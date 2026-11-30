import { describe, expect, test } from "bun:test";
import { Value } from "@sinclair/typebox/value";

import {
  canFlash,
  flashesLeft,
  flashPoints,
  lifeState,
  pointsLeft,
  refreshFlashes,
  rollOutcome,
  skillValue,
  spendFlash,
  talent,
} from "./rules";
import { createData, getName, HeroSchema, parse, type Group } from "./schema";

const groupWith = (...points: number[]): Group => {
  const { action } = createData("Hero").groups;
  return {
    ...action,
    skills: action.skills.map((skill, index) => ({
      ...skill,
      points: points[index] ?? 0,
    })),
  };
};

describe("character creation", () => {
  test("talent and Geistesblitzpunkte are tenths, rounded from .5 up", () => {
    expect(talent(groupWith(50, 79))).toBe(13);
    expect(talent(groupWith(50, 73))).toBe(12);
    expect(talent(groupWith(100, 75))).toBe(18);
    expect(flashPoints(groupWith(50, 79))).toBe(1);
    expect(flashPoints(groupWith(100, 75))).toBe(2);
    expect(flashPoints(groupWith(40))).toBe(0);
  });

  test("a skill is worth its points plus the talent", () => {
    const group = groupWith(50, 79);
    expect(skillValue(group, group.skills[0] ?? { name: "", points: 0 })).toBe(
      63,
    );
  });

  test("400 points to spend across all groups", () => {
    const data = createData("Hero");
    expect(pointsLeft(data)).toBe(400);
    data.groups.knowledge = groupWith(100, 50);
    data.groups.social = groupWith(300);
    expect(pointsLeft(data)).toBe(-50);
  });
});

describe("probes", () => {
  test("the first tenth of the value is critical, the last tenth of the rest too", () => {
    expect(rollOutcome(7, 70)).toBe("criticalSuccess");
    expect(rollOutcome(8, 70)).toBe("success");
    expect(rollOutcome(70, 70)).toBe("success");
    expect(rollOutcome(71, 70)).toBe("failure");
    expect(rollOutcome(97, 70)).toBe("failure");
    expect(rollOutcome(98, 70)).toBe("criticalFailure");
  });

  test("1 and 100 are always critical", () => {
    expect(rollOutcome(1, 0)).toBe("criticalSuccess");
    expect(rollOutcome(100, 120)).toBe("criticalFailure");
    expect(rollOutcome(99, 120)).toBe("success");
  });

  test("a Geistesblitz re-rolls plain failures once", () => {
    expect(canFlash("failure", false)).toBe(true);
    expect(canFlash("failure", true)).toBe(false);
    expect(canFlash("criticalFailure", false)).toBe(false);
  });

  test("spending stops at the group maximum, refreshing clears every group", () => {
    const data = createData("Hero");
    data.groups.action = groupWith(100, 75);
    const once = spendFlash(data, "action");
    const thrice = spendFlash(spendFlash(once, "action"), "action");
    expect(once.groups.action.spent).toBe(1);
    expect(thrice.groups.action.spent).toBe(2);
    expect(flashesLeft(thrice.groups.action)).toBe(0);
    expect(spendFlash(data, "social")).toBe(data);
    expect(refreshFlashes(thrice).groups.action.spent).toBe(0);
  });

  test("life points: unconscious below 10, dead at 0", () => {
    expect(lifeState(10)).toBe("fine");
    expect(lifeState(9)).toBe("unconscious");
    expect(lifeState(0)).toBe("dead");
  });
});

describe("schema", () => {
  test("a new hero has 100 life points and twelve empty rows per group", () => {
    const data = createData("Howky");
    expect(Value.Check(HeroSchema, data)).toBe(true);
    expect(getName(data)).toBe("Howky");
    expect(data.lifePoints).toBe(100);
    expect(data.groups.social.skills).toHaveLength(12);
  });

  test("parse turns partial and garbage data into valid sheets", () => {
    const partial = parse({
      name: "Howky",
      groups: { action: { skills: [{ name: "Klettern" }] } },
    });
    expect(Value.Check(HeroSchema, partial)).toBe(true);
    expect(partial.groups.action.skills[0]).toEqual({
      name: "Klettern",
      points: 0,
    });
    expect(partial.groups.action.skills).toHaveLength(12);
    for (const garbage of [{}, null, "hero", [1, 2], 42]) {
      expect(Value.Check(HeroSchema, parse(garbage))).toBe(true);
    }
  });
});
