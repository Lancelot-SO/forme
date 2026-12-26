"use client";

import { Fragment, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";

type CodeInputsProps = {
  legend: string;
  /** One string per box. */
  value: string[];
  onChange: (value: string[]) => void;
  /** Characters per box. */
  segmentLength: number;
  /** Strips anything that is not allowed in the code. */
  sanitize: (text: string) => string;
  /** HTML pattern for one full box. */
  pattern: string;
  title: string;
  segmentLabel: (index: number) => string;
  placeholders?: string[];
  inputMode?: "numeric" | "text";
  autoComplete?: string;
  separator?: ReactNode;
  className?: string;
  inputClassName?: string;
};

/**
 * A code split across several boxes. Typing or pasting flows into the
 * following boxes, and Backspace in an empty box steps back.
 */
export function CodeInputs({
  legend,
  value,
  onChange,
  segmentLength,
  sanitize,
  pattern,
  title,
  segmentLabel,
  placeholders,
  inputMode = "text",
  autoComplete = "off",
  separator,
  className = "",
  inputClassName = "",
}: CodeInputsProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function focusBox(index: number) {
    const input = inputs.current[Math.max(0, Math.min(index, value.length - 1))];
    input?.focus();
    input?.select();
  }

  function handleChange(index: number, raw: string) {
    const text = sanitize(raw);
    const next = [...value];
    if (text.length <= segmentLength) {
      next[index] = text;
      onChange(next);
      if (text.length === segmentLength && index < value.length - 1) {
        focusBox(index + 1);
      }
      return;
    }
    // Overflow (fast typing or a paste): spill into the boxes that follow.
    let box = index;
    for (
      let offset = 0;
      offset < text.length && box < value.length;
      offset += segmentLength, box += 1
    ) {
      next[box] = text.slice(offset, offset + segmentLength);
    }
    onChange(next);
    const last = box - 1;
    focusBox(next[last].length === segmentLength ? last + 1 : last);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && value[index] === "" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
    }
  }

  return (
    <fieldset className={className}>
      <legend className="sr-only">{legend}</legend>
      {value.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 && separator}
          <input
            ref={(element) => {
              inputs.current[index] = element;
            }}
            aria-label={segmentLabel(index)}
            value={segment}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            required
            pattern={pattern}
            title={title}
            inputMode={inputMode}
            autoComplete={index === 0 ? autoComplete : "off"}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            placeholder={placeholders?.[index]}
            className={`min-w-0 rounded-none border bg-white text-center font-serif leading-[normal] text-wine outline-none placeholder:text-[#b5a898] focus-visible:border-wine focus-visible:shadow-[inset_0_0_0_0.5px_var(--color-wine)] ${
              segment === "" ? "border-line" : "border-wine"
            } ${inputClassName}`}
          />
        </Fragment>
      ))}
    </fieldset>
  );
}
