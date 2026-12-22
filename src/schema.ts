import type { Static, TSchema } from '@sinclair/typebox';
import * as Type from '@sinclair/typebox';
import * as Value from '@sinclair/typebox/value';

const text = () => Type.String({ default: '' });
/** Fixed-length rows, as printed on the sheet. */
const rows = <T extends TSchema>(item: T, length: number) =>
  Type.Array(item, {
    minItems: length,
    maxItems: length,
    default: Array.from({ length }, () => Value.Create(item)),
  });

/** Rows per group; the printed sheet leaves room for about this many. */
export const SKILL_ROWS = 12;

const SkillSchema = Type.Object({
  name: text(),
  points: Type.Integer({ minimum: 0, maximum: 100, default: 0 }),
});

const GroupSchema = Type.Object({
  skills: rows(SkillSchema, SKILL_ROWS),
  spent: Type.Integer({ minimum: 0, maximum: 20, default: 0 }),
});

export const HeroSchema = Type.Object({
  name: text(),
  gender: text(),
  age: text(),
  build: text(),
  religion: text(),
  profession: text(),
  maritalStatus: text(),
  lifePoints: Type.Integer({ minimum: 0, maximum: 100, default: 100 }),
  groups: Type.Object({
    action: GroupSchema,
    knowledge: GroupSchema,
    social: GroupSchema,
  }),
  inventory: text(),
  notes: text(),
});

export type HeroSheetData = Static<typeof HeroSchema>;
export type GroupKey = keyof HeroSheetData['groups'];
export type Group = Static<typeof GroupSchema>;
export type Skill = Static<typeof SkillSchema>;

export const parse = (raw: unknown): HeroSheetData => Value.Cast(HeroSchema, raw ?? {});

export function createData(name: string): HeroSheetData {
  return { ...parse({}), name };
}

export const getName = (data: HeroSheetData) => data.name;
