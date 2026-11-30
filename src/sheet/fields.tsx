import type { SheetProps } from "@fumblevtt/sdk";

import type { Test } from "../rules";
import type { HeroSheetData } from "../schema";

export type SectionProps = {
  data: HeroSheetData;
  onChange: SheetProps<HeroSheetData>["onChange"];
  readOnly: boolean;
};

export type StartTest = (test: Test) => void;

type InputProps<T> = {
  value: T;
  onChange: (value: T) => void;
  disabled: boolean;
  label?: string;
  className?: string;
};

export function TextInput({
  value,
  onChange,
  disabled,
  label,
  className,
}: InputProps<string>) {
  return (
    <input
      type="text"
      className={className}
      value={value}
      disabled={disabled}
      aria-label={label}
      onChange={(event) => onChange(event.currentTarget.value)}
    />
  );
}

export function TextArea({
  value,
  onChange,
  disabled,
  label,
}: InputProps<string>) {
  return (
    <textarea
      value={value}
      disabled={disabled}
      aria-label={label}
      onChange={(event) => onChange(event.currentTarget.value)}
    />
  );
}

export function NumberInput({
  value,
  onChange,
  disabled,
  label,
  className,
  max,
}: InputProps<number> & { max: number }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      className={className}
      min={0}
      max={max}
      value={value}
      disabled={disabled}
      aria-label={label}
      onChange={(event) => {
        const parsed = Math.trunc(Number(event.currentTarget.value));
        onChange(
          Number.isFinite(parsed) ? Math.min(max, Math.max(0, parsed)) : 0,
        );
      }}
    />
  );
}

export function BoltIcon() {
  return (
    <svg
      className="htbah-bolt"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d="M13.5 1.5 3.5 13.5h7l-1.5 9 10.5-12.5h-7z" />
    </svg>
  );
}
