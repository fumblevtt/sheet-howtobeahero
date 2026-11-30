import { useLocalize } from "@fumblevtt/sdk";

import {
  flashPoints,
  groupPoints,
  MAX_SKILL,
  skillValue,
  talent,
} from "../rules";
import type { Group, GroupKey } from "../schema";
import {
  BoltIcon,
  NumberInput,
  TextInput,
  type SectionProps,
  type StartTest,
} from "./fields";

type Props = SectionProps & { group: GroupKey; startTest: StartTest };

export function SkillGroup({
  group: key,
  data,
  onChange,
  readOnly,
  startTest,
}: Props) {
  const t = useLocalize();
  const group = data.groups[key];
  const name = t(`groups.${key}`);
  const talentValue = talent(group);
  const flashes = flashPoints(group);
  const used = Math.min(group.spent, flashes);

  const setGroup = (update: (current: Group) => Group) =>
    onChange((sheet) => ({
      ...sheet,
      groups: { ...sheet.groups, [key]: update(sheet.groups[key]) },
    }));
  const setSkill = (index: number, patch: Partial<Group["skills"][number]>) =>
    setGroup((current) => ({
      ...current,
      skills: current.skills.map((skill, at) =>
        at === index ? { ...skill, ...patch } : skill,
      ),
    }));

  return (
    <section
      className={`htbah-group htbah-group--${key}`}
      aria-labelledby={`htbah-group-${key}`}
    >
      <header className="htbah-group__head">
        <h2 id={`htbah-group-${key}`}>{name}</h2>
        <button
          type="button"
          className="htbah-talent"
          disabled={readOnly}
          title={t("roll.talentTitle", { name, value: talentValue })}
          onClick={() =>
            startTest({
              label: t("roll.talent", { name }),
              target: talentValue,
              group: key,
            })
          }
        >
          <small>{t("groups.talent")}</small>
          <b>{talentValue}</b>
        </button>
        <div className="htbah-group__meta">
          <div
            className="htbah-flashes"
            role="group"
            aria-label={t("flash.pool", {
              name,
              left: flashes - used,
              max: flashes,
            })}
          >
            <small>{t("flash.short")}</small>
            {flashes === 0 && <span className="htbah-flashes__none">–</span>}
            {Array.from({ length: flashes }, (_, index) => {
              const available = index < flashes - used;
              return (
                <button
                  key={index}
                  type="button"
                  className={`htbah-flash ${available ? "" : "htbah-flash--spent"}`}
                  disabled={readOnly}
                  title={t(available ? "flash.spend" : "flash.restore")}
                  aria-label={t(available ? "flash.spend" : "flash.restore")}
                  onClick={() =>
                    setGroup((current) => ({
                      ...current,
                      spent: Math.max(
                        0,
                        Math.min(current.spent, flashes) + (available ? 1 : -1),
                      ),
                    }))
                  }
                >
                  <BoltIcon />
                </button>
              );
            })}
          </div>
          <small className="htbah-group__points">
            {t("groups.points", { points: groupPoints(group) })}
          </small>
        </div>
      </header>

      <div className="htbah-skills__head" aria-hidden="true">
        <span>{t("skills.name")}</span>
        <span>{t("skills.points")}</span>
        <span>{t("skills.value")}</span>
      </div>
      <ol className="htbah-skills">
        {group.skills.map((skill, index) => {
          const label = skill.name.trim();
          const value = skillValue(group, skill);
          const over = value > MAX_SKILL;
          return (
            <li
              key={index}
              className={`htbah-skill ${label ? "" : "htbah-skill--empty"}`}
            >
              <TextInput
                value={skill.name}
                onChange={(value) => setSkill(index, { name: value })}
                disabled={readOnly}
                label={t("skills.nameLabel", { group: name, n: index + 1 })}
              />
              <NumberInput
                className="htbah-points"
                value={skill.points}
                max={MAX_SKILL}
                onChange={(points) => setSkill(index, { points })}
                disabled={readOnly}
                label={t("skills.pointsLabel", {
                  name: label || t("skills.row", { n: index + 1 }),
                })}
              />
              <button
                type="button"
                className={`htbah-value ${over ? "htbah-value--over" : ""}`}
                disabled={readOnly || !label}
                title={
                  label
                    ? `${t("roll.skillTitle", { name: label, value })}${over ? ` · ${t("skills.over", { max: MAX_SKILL })}` : ""}`
                    : undefined
                }
                onClick={() => startTest({ label, target: value, group: key })}
              >
                {label ? value : ""}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
