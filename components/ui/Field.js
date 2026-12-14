"use client";

import { useId } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const baseControl =
  "w-full rounded-field border bg-surface text-sm text-ink placeholder:text-muted-light transition duration-200 outline-none disabled:cursor-not-allowed disabled:bg-cream disabled:text-muted";

const controlState = (error) =>
  error
    ? "border-danger focus:border-danger focus:ring-4 focus:ring-danger/10"
    : "border-line hover:border-line-strong focus:border-ink focus:ring-4 focus:ring-ink/5";

/* --- Label + error shell ------------------------------------------------ */

/** Callers can override the default full-bleed width, e.g. "w-44". */
const hasWidth = (className) => /(^|\s)(w-|basis-|flex-|min-w-)/.test(className || "");

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
  icon: Icon,
}) {
  return (
    <div className={cn(!hasWidth(className) && "w-full", className)}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold tracking-wide text-muted uppercase"
        >
          {Icon ? <Icon className="size-3.5" aria-hidden="true" /> : null}
          {label}
          {required ? <span className="text-danger">*</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className="mt-1.5 flex items-center gap-1 text-[12px] font-medium text-danger">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[12px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/* --- Input --------------------------------------------------------------- */

export function Input({
  label,
  error,
  hint,
  required,
  className,
  wrapperClassName,
  id,
  icon,
  prefix,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <Field
      label={label}
      htmlFor={inputId}
      error={error}
      hint={hint}
      required={required}
      className={wrapperClassName}
      icon={icon}
    >
      <div className="relative">
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm text-muted">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          className={cn(
            baseControl,
            controlState(error),
            "h-11 px-3.5",
            prefix && "pl-9",
            className
          )}
          {...props}
        />
      </div>
    </Field>
  );
}

/* --- Select --------------------------------------------------------------- */

export function Select({
  label,
  error,
  hint,
  required,
  className,
  wrapperClassName,
  id,
  icon,
  options = [],
  placeholder,
  children,
  ...props
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <Field
      label={label}
      htmlFor={selectId}
      error={error}
      hint={hint}
      required={required}
      className={wrapperClassName}
      icon={icon}
    >
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          className={cn(
            baseControl,
            controlState(error),
            "h-11 cursor-pointer appearance-none pr-10 pl-3.5",
            className
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {children ??
            options.map((opt) => {
              const value = typeof opt === "object" ? opt.value : opt;
              const text = typeof opt === "object" ? opt.label : opt;
              return (
                <option key={String(value)} value={value}>
                  {text}
                </option>
              );
            })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}

/* --- Textarea -------------------------------------------------------------- */

export function Textarea({
  label,
  error,
  hint,
  required,
  className,
  wrapperClassName,
  id,
  rows = 4,
  ...props
}) {
  const generatedId = useId();
  const areaId = id || generatedId;

  return (
    <Field
      label={label}
      htmlFor={areaId}
      error={error}
      hint={hint}
      required={required}
      className={wrapperClassName}
    >
      <textarea
        id={areaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        className={cn(
          baseControl,
          controlState(error),
          "resize-y px-3.5 py-3 leading-relaxed",
          className
        )}
        {...props}
      />
    </Field>
  );
}

/* --- Checkbox ---------------------------------------------------------------- */

export function Checkbox({ label, description, className, id, ...props }) {
  const generatedId = useId();
  const boxId = id || generatedId;

  return (
    <label
      htmlFor={boxId}
      className={cn(
        "flex cursor-pointer items-start gap-3 select-none",
        className
      )}
    >
      <input
        id={boxId}
        type="checkbox"
        className="do-check"
        {...props}
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[12px] leading-snug text-muted">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

/* --- Switch ------------------------------------------------------------------- */

export function Switch({ label, description, checked, onChange, id, className }) {
  const generatedId = useId();
  const switchId = id || generatedId;

  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <label htmlFor={switchId} className="min-w-0 cursor-pointer">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[12px] leading-snug text-muted">
            {description}
          </span>
        ) : null}
      </label>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-pill border transition-colors duration-200",
          checked ? "border-ink bg-ink" : "border-line-strong bg-cream-deep"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4.5 rounded-full bg-surface shadow-soft transition-[left] duration-200",
            checked ? "left-[22px]" : "left-0.5"
          )}
        />
      </button>
    </div>
  );
}
