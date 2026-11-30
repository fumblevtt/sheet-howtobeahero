import type { Group, GroupKey, HeroSheetData, Skill } from "./schema";

export const GROUPS = [
  "action",
  "knowledge",
  "social",
] as const satisfies readonly GroupKey[];

export const SKILL_POINTS = 400;
export const MAX_LIFE = 100;
export const UNCONSCIOUS_BELOW = 10;
export const MAX_SKILL = 100;

export type TestRollData = {
  kind: "test";
  target: number;
  group: GroupKey;
  flash: boolean;
};

export type Test = { label: string; target: number; group: GroupKey };

// The rules round commercially (from .5 up); every value here is positive, so Math.round does.
const tenth = (value: number) => Math.round(value / 10);

export const groupPoints = (group: Group) =>
  group.skills.reduce((total, skill) => total + skill.points, 0);

export const talent = (group: Group) => tenth(groupPoints(group));

export const skillValue = (group: Group, skill: Skill) =>
  skill.points + talent(group);

export const flashPoints = (group: Group) => tenth(talent(group));

export const flashesLeft = (group: Group) =>
  Math.max(0, flashPoints(group) - group.spent);

export const pointsLeft = (data: HeroSheetData) =>
  SKILL_POINTS -
  GROUPS.reduce((total, key) => total + groupPoints(data.groups[key]), 0);

export type Outcome =
  "criticalSuccess" | "success" | "failure" | "criticalFailure";

export function rollOutcome(d100: number, target: number): Outcome {
  if (d100 === 1) return "criticalSuccess";
  if (d100 === 100) return "criticalFailure";
  if (d100 <= target)
    return d100 <= tenth(target) ? "criticalSuccess" : "success";
  // The wiki's example (value 70 → 97–100) contradicts its own 10 % rule; this follows the rule (98–100).
  return d100 > 100 - tenth(100 - target) ? "criticalFailure" : "failure";
}

export const canFlash = (outcome: Outcome, flash: boolean) =>
  outcome === "failure" && !flash;

export function spendFlash(data: HeroSheetData, key: GroupKey): HeroSheetData {
  const group = data.groups[key];
  if (flashesLeft(group) === 0) return data;
  return {
    ...data,
    groups: { ...data.groups, [key]: { ...group, spent: group.spent + 1 } },
  };
}

export const refreshFlashes = (data: HeroSheetData): HeroSheetData => ({
  ...data,
  groups: {
    action: { ...data.groups.action, spent: 0 },
    knowledge: { ...data.groups.knowledge, spent: 0 },
    social: { ...data.groups.social, spent: 0 },
  },
});

export type LifeState = "fine" | "unconscious" | "dead";

export const lifeState = (lifePoints: number): LifeState =>
  lifePoints <= 0
    ? "dead"
    : lifePoints < UNCONSCIOUS_BELOW
      ? "unconscious"
      : "fine";
