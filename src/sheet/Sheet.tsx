import { NumberInput, type SheetProps, TextArea, TextInput, useLocalize } from '@fumblevtt/sdk';

import {
  GROUPS,
  lifeState,
  MAX_LIFE,
  pointsLeft,
  refreshFlashes,
  SKILL_POINTS,
  type Test,
  type TestRollData,
} from '../rules';
import type { HeroSheetData } from '../schema';
import { BoltIcon } from './BoltIcon';
import { SkillGroup } from './SkillGroup';

const PERSONAL = [
  'gender',
  'age',
  'build',
  'religion',
  'profession',
  'maritalStatus',
] as const satisfies readonly (keyof HeroSheetData)[];

export function HeroSheet({ data, onChange, roll, readOnly }: SheetProps<HeroSheetData>) {
  const t = useLocalize();

  function rollTest(test: Test) {
    const rollData: TestRollData = { kind: 'test', ...test, flash: false };
    void roll({ formula: '1d100', label: test.label, data: rollData });
  }

  const set = (key: (typeof PERSONAL)[number] | 'name' | 'inventory' | 'notes') => ({
    value: data[key],
    disabled: readOnly,
    onChange: (value: string) => onChange((sheet) => ({ ...sheet, [key]: value })),
  });

  const left = pointsLeft(data);
  const life = lifeState(data.lifePoints);

  return (
    <div className="htbah-sheet">
      <article className="htbah-page">
        <header className="htbah-banner">
          <span
            className="htbah-brand"
            aria-hidden="true"
          >
            How to be a <b>Hero</b>
          </span>
          <label className="htbah-name">
            <span>{t('personal.name')}</span>
            <TextInput {...set('name')} />
          </label>
        </header>

        <div className="htbah-top">
          <section
            className="htbah-card htbah-personal"
            aria-label={t('personal.title')}
          >
            {PERSONAL.map((key) => (
              <label
                key={key}
                className="htbah-field"
              >
                <span>{t(`personal.${key}`)}</span>
                <TextInput {...set(key)} />
              </label>
            ))}
          </section>

          <section className={`htbah-card htbah-life htbah-life--${life}`}>
            <label className="htbah-life__value">
              <span>{t('life.title')}</span>
              <span className="htbah-life__number">
                <NumberInput
                  value={data.lifePoints}
                  max={MAX_LIFE}
                  disabled={readOnly}
                  onChange={(lifePoints) => onChange((sheet) => ({ ...sheet, lifePoints }))}
                />
                <small>/ {MAX_LIFE}</small>
              </span>
            </label>
            <div
              className="htbah-life__bar"
              aria-hidden="true"
            >
              <span style={{ width: `${data.lifePoints}%` }} />
            </div>
            <p className="htbah-life__state">{t(`life.${life}`)}</p>
          </section>
        </div>

        <div className="htbah-groups">
          {GROUPS.map((group) => (
            <SkillGroup
              key={group}
              group={group}
              data={data}
              onChange={onChange}
              readOnly={readOnly}
              startTest={rollTest}
            />
          ))}
        </div>

        <div className="htbah-halves">
          <label className="htbah-card htbah-note">
            <span className="htbah-card__title">{t('notes.inventory')}</span>
            <TextArea {...set('inventory')} />
          </label>
          <label className="htbah-card htbah-note">
            <span className="htbah-card__title">{t('notes.notes')}</span>
            <TextArea {...set('notes')} />
          </label>
        </div>

        <footer className="htbah-footer">
          <p>
            {t('points.total')} <b>{SKILL_POINTS}</b>
          </p>
          <p className={left < 0 ? 'htbah-footer--over' : undefined}>
            {t('points.left')} <b>{left}</b>
          </p>
          <button
            type="button"
            className="htbah-chip"
            disabled={readOnly}
            title={t('flash.refreshTitle')}
            onClick={() => onChange(refreshFlashes)}
          >
            <BoltIcon />
            {t('flash.refresh')}
          </button>
        </footer>
      </article>
    </div>
  );
}
