import { useState } from "react";
import { type ChatRollProps, useLocalize } from "@fumblevtt/sdk";
import { Type } from "@sinclair/typebox";
import { Value } from "@sinclair/typebox/value";

import {
  canFlash,
  flashesLeft,
  GROUPS,
  rollOutcome,
  spendFlash,
  type TestRollData,
} from "./rules";
import type { HeroSheetData } from "./schema";
import { BoltIcon } from "./sheet/fields";

/** `Roll.data` is opaque JSON; only rolls made by this sheet have it. */
const TestData = Type.Object({
  kind: Type.Literal("test"),
  target: Type.Integer(),
  group: Type.Union(GROUPS.map((group) => Type.Literal(group))),
  flash: Type.Boolean(),
});

const d100 = (total: number) => String(total).padStart(2, "0");

export function HeroChatRoll({
  roll,
  children,
  sheet,
}: ChatRollProps<HeroSheetData>) {
  const t = useLocalize();
  /** Until the re-roll arrives, so a second click spends nothing. */
  const [flashing, setFlashing] = useState(false);
  const data: unknown = roll.data;

  if (!Value.Check(TestData, data)) {
    return (
      <div className="htbah-chat">
        <p className="htbah-chat__label">{roll.label}</p>
        <p className="htbah-chat__result">{children}</p>
      </div>
    );
  }

  const outcome = rollOutcome(roll.total, data.target);
  const left = sheet ? flashesLeft(sheet.data.groups[data.group]) : 0;
  return (
    <div className={`htbah-chat htbah-chat--${data.group}`}>
      <p className="htbah-chat__label">
        {roll.label}
        {data.flash && (
          <span className="htbah-chat__flash">
            <BoltIcon />
            {t("flash.name")}
          </span>
        )}
      </p>
      <p className="htbah-chat__result">
        <strong>{d100(roll.total)}</strong>
        <span>{t("chat.versus", { target: data.target })}</span>
      </p>
      <p className={`htbah-outcome htbah-outcome--${outcome}`}>
        {t(`outcome.${outcome}`)}
      </p>
      {sheet && canFlash(outcome, data.flash) && left > 0 && (
        <button
          type="button"
          className="htbah-chip htbah-chip--primary htbah-chat__reroll"
          disabled={flashing}
          onClick={() => {
            setFlashing(true);
            sheet.onChange((current) => spendFlash(current, data.group));
            const rollData: TestRollData = { ...data, flash: true };
            void sheet.roll({
              formula: "1d100",
              label: roll.label,
              data: rollData,
            });
          }}
        >
          <BoltIcon />
          {t("flash.use", { left })}
        </button>
      )}
    </div>
  );
}
