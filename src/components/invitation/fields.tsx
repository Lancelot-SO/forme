"use client";

import Image from "next/image";
import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";
import { CtaArrow } from "@/components/cta";

const labelClass = "eyebrow text-[10px] tracking-[0.26em] text-taupe";
const hintClass = "text-[12px] font-light leading-[normal] text-taupe";
const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-wine";

/** The underline is wine once a field holds a value, and a pale rule while it is empty. */
function underline(filled: boolean) {
  return `border-b ${
    filled ? "border-wine" : "border-line"
  } focus-visible:border-wine focus-visible:shadow-[0_1px_0_0_var(--color-wine)]`;
}

type TextFieldProps = Omit<ComponentProps<"input">, "value" | "onChange"> & {
  label: string;
  hint?: string;
  value: string;
  onValueChange: (value: string) => void;
};

export function TextField({
  label,
  hint,
  value,
  onValueChange,
  className = "",
  ...input
}: TextFieldProps) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-2.5 ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={`w-full rounded-none bg-transparent pb-3 text-[16px] font-light leading-[normal] text-ink outline-none lg:text-[17px] placeholder:text-[#b5a898] ${underline(
          value !== "",
        )}`}
        {...input}
      />
      {hint && (
        <p id={`${id}-hint`} className={hintClass}>
          {hint}
        </p>
      )}
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly string[];
  required?: boolean;
};

export function SelectField({
  label,
  name,
  value,
  onValueChange,
  options,
  required,
}: SelectFieldProps) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          required={required}
          onChange={(event) => onValueChange(event.target.value)}
          className={`w-full cursor-pointer appearance-none rounded-none bg-transparent pb-3 pr-6 text-[16px] font-light leading-[normal] outline-none lg:text-[17px] ${
            value === "" ? "text-[#b5a898]" : "text-ink"
          } ${underline(value !== "")}`}
        >
          <option value="" disabled={required}>
            Choose one
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-ink">
              {option}
            </option>
          ))}
        </select>
        <Image
          src="/icons/invitation-chevron-down.svg"
          alt=""
          width={16}
          height={16}
          className="pointer-events-none absolute right-0 top-[3px]"
        />
      </div>
    </div>
  );
}

/** Legend styled as the small uppercase field label. */
export function GroupLegend({
  children,
  className = "mb-3",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <legend className={`${labelClass} p-0 ${className}`}>{children}</legend>;
}

type ChoiceCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  title: string;
  body: string;
  required?: boolean;
  /** "radio" shows the round marker beside the title (membership cards). */
  marker?: boolean;
};

/** Bordered card that behaves as a radio button. */
export function ChoiceCard({
  name,
  value,
  checked,
  onSelect,
  title,
  body,
  required,
  marker = false,
}: ChoiceCardProps) {
  return (
    <label
      className={`flex cursor-pointer flex-col border ${
        marker ? "gap-2 p-5 lg:gap-2.5 lg:p-6" : "gap-1.5 p-3.5 lg:p-[18px]"
      } ${
        checked
          ? "border-wine bg-white shadow-[inset_0_0_0_0.5px_var(--color-wine)]"
          : "border-line hover:border-taupe"
      } ${focusRing}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span
          className={`font-serif leading-[normal] text-wine ${
            marker
              ? "text-[22px] lg:text-[clamp(20px,1.39vw,24px)]"
              : "text-[clamp(15px,4.58vw,18px)] md:text-[18px] lg:text-[20px] min-[92.5rem]:text-[clamp(15px,calc(2.6vw-25px),20px)]"
          }`}
        >
          {title}
        </span>
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          required={required}
          onChange={() => onSelect(value)}
          className="sr-only"
        />
        {marker && (
          <Image
            src={
              checked
                ? "/icons/invitation-radio-on.svg"
                : "/icons/invitation-radio-off.svg"
            }
            alt=""
            width={16}
            height={16}
            className="shrink-0"
          />
        )}
      </span>
      <span
        className={`font-light text-taupe ${
          marker ? "text-[13px] leading-[1.55]" : "text-[12px] leading-[1.5]"
        }`}
      >
        {body}
      </span>
    </label>
  );
}

type ChipProps = {
  name: string;
  value: string;
  checked: boolean;
  onToggle: (value: string, checked: boolean) => void;
};

/** Pill that behaves as a checkbox. */
export function Chip({ name, value, checked, onToggle }: ChipProps) {
  return (
    <label
      className={`cursor-pointer rounded-full border px-4 py-[9px] text-[14px] lg:px-[18px] lg:py-2.5 leading-[normal] ${
        checked
          ? "border-wine bg-wine text-ivory"
          : "border-line text-ink hover:border-taupe"
      } ${focusRing}`}
    >
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => onToggle(value, event.target.checked)}
        className="sr-only"
      />
      {value}
    </label>
  );
}

type YesNoProps = {
  name: string;
  legend: string;
  value: "" | "no" | "yes";
  onValueChange: (value: "no" | "yes") => void;
};

/** No / Yes segmented pill. Nothing is selected until the applicant answers. */
export function YesNo({ name, legend, value, onValueChange }: YesNoProps) {
  return (
    <fieldset className="flex shrink-0 rounded-full border border-line">
      <legend className="sr-only">{legend}</legend>
      {(["no", "yes"] as const).map((option) => (
        <label
          key={option}
          className={`cursor-pointer rounded-full px-4 py-[7px] text-[13px] lg:px-[18px] leading-[normal] ${
            value === option ? "bg-wine text-ivory" : "text-taupe"
          } ${focusRing}`}
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onValueChange(option)}
            className="sr-only"
          />
          {option === "no" ? "No" : "Yes"}
        </label>
      ))}
    </fieldset>
  );
}

type CheckRowProps = {
  name: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  required?: boolean;
  children: ReactNode;
};

/** Ruled row with a square checkbox, used for the agreements. */
export function CheckRow({
  name,
  checked,
  onCheckedChange,
  required,
  children,
}: CheckRowProps) {
  const id = useId();
  return (
    <div className="flex items-start gap-3 border-b border-line py-3.5 lg:items-center lg:gap-3.5 lg:py-4">
      <span
        className={`relative mt-px size-[18px] shrink-0 border lg:mt-0 ${
          checked ? "border-wine bg-wine" : "border-taupe bg-white"
        } ${focusRing}`}
      >
        <input
          id={id}
          type="checkbox"
          name={name}
          checked={checked}
          required={required}
          onChange={(event) => onCheckedChange(event.target.checked)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
        {checked && (
          <Image
            src="/icons/invitation-checkbox-check.svg"
            alt=""
            width={14}
            height={14}
            className="pointer-events-none absolute left-px top-px"
          />
        )}
      </span>
      <label
        htmlFor={id}
        className="flex-1 cursor-pointer text-[14px] leading-[1.5] text-wine lg:leading-[normal] lg:text-ink"
      >
        {children}
        {/* Mobile and tablet mark required rows inline; desktop uses the tag on the right. */}
        {required && (
          <span className="whitespace-pre lg:hidden">{"  (required)"}</span>
        )}
      </label>
      {required && (
        <span className="eyebrow hidden shrink-0 text-[9px] tracking-[0.22em] text-taupe lg:block">
          Required
        </span>
      )}
    </div>
  );
}

/** Submit button styled to match the shared <Cta /> link. */
export function PrimaryButton({
  label,
  disabled,
}: {
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="group inline-flex cursor-pointer items-center bg-wine px-7 py-[18px] text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:cursor-wait disabled:opacity-70"
    >
      <span className="eyebrow whitespace-nowrap text-[11px] tracking-[0.24em]">
        {label}
      </span>
      <CtaArrow />
    </button>
  );
}
