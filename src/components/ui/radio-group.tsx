import React, { forwardRef } from "react";

export type RadioSize = "sm" | "md" | "lg";

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  id?: string;
  label?: React.ReactNode;
  labelPosition?: "right" | "left";
  size?: RadioSize;
  className?: string;
}

const sizeMap = {
  sm: { box: "w-4 h-4", dot: "w-2 h-2" },
  md: { box: "w-5 h-5", dot: "w-3 h-3" },
  lg: { box: "w-6 h-6", dot: "w-4 h-4" },
};

/**
 * Accessible radio input built with Tailwind + CSS variables.
 * - Border color uses CSS variable `--secondary`
 * - Dot fill uses CSS variable `--primary`
 *
 * Example usage:
 * <Radio name="answer" value="yes" label="Yes" />
 */
const RadioInput = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      id,
      name,
      value,
      label,
      labelPosition = "right",
      size = "md",
      className = "",
      disabled,
      ...rest
    },
    ref
  ) => {
    const uid = id ?? `${name ?? "radio"}-${String(value ?? Math.random())}`;
    const s = sizeMap[size] ?? sizeMap.md;

    return (
      <label
        htmlFor={uid}
        className={`inline-flex items-center gap-2 select-none cursor-pointer ${disabled ? "opacity-60 cursor-not-allowed" : ""
          } ${className}`}
        // set Tailwind ring color to --primary for focus-visible ring
        style={{ ["--tw-ring-color" as any]: "var(--primary)" }}
      >
        {label && labelPosition === "left" ? (
          <span className="text-sm">{label}</span>
        ) : null}

        {/* Native input kept for accessibility, visually hidden */}
        <input
          ref={ref}
          id={uid}
          name={name}
          value={value}
          type="radio"
          disabled={disabled}
          className="sr-only"
          {...rest}
        />

        {/* Custom visual control */}
        <span
          aria-hidden
          className={`flex items-center justify-center rounded-full border transition-colors duration-150 ease-out ${s.box}`}
          // border color uses --secondary
          style={{ borderColor: "var(--secondary)", boxShadow: "none" }}
        >
          {/* dot: visibility controlled via :checked using sibling input — but because input is sr-only we rely on attributes provided by React props (checked) to render dot. */}
          {/* We can't use CSS sibling selectors with inline structure reliably, so we read checked from rest props when provided. For uncontrolled inputs (defaultChecked) the visual won't auto-sync unless parent controls checked. To keep things simple, prefer controlled usage. */}
          <span
            className={`rounded-full transform transition-all duration-150 ease-out ${s.dot} scale-0 opacity-0`}
            style={{ backgroundColor: "var(--primary)" }}
          />
        </span>

        {label && labelPosition === "right" ? (
          <span className="text-sm">{label}</span>
        ) : null}

        <style jsx>{`
          /* Use adjacent sibling selector: input (sr-only) + span control + span.dot */
          /* Structure: label > input + span.control > span.dot won't let us select dot based on input checked with pure CSS easily, so we target input:checked + span (control) by placing input before control element. */
          label > input:checked + span > span {
            transform: scale(1);
            opacity: 1;
          }

          label > input:focus-visible + span {
            /* focus ring */
            box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.06), 0 0 0 2px var(--primary);
          }

          /* disabled state */
          label > input:disabled + span {
            opacity: 0.6;
          }
        `}</style>
      </label>
    );
  }
);

RadioInput.displayName = "Radio";

export default RadioInput;
