/*
 * Shared component (no "use client" on purpose): server components render it
 * directly, which keeps icon props from crossing the server/client boundary.
 * Client components may still import it and attach handlers.
 */

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-ink text-white hover:bg-ink-soft active:bg-ink disabled:bg-ink/40 shadow-soft",
  accent:
    "bg-accent text-ink hover:bg-accent-strong active:bg-accent-strong shadow-soft",
  outline:
    "border border-line-strong bg-surface text-ink hover:border-ink hover:bg-cream",
  ghost: "text-ink hover:bg-cream-deep",
  soft: "bg-accent-soft text-ink hover:bg-accent",
  danger: "bg-danger text-white hover:bg-danger/90 shadow-soft",
  success: "bg-success text-white hover:bg-success/90 shadow-soft",
  subtle: "bg-cream-deep text-ink hover:bg-line",
};

const SIZES = {
  xs: "h-8 px-3 text-xs gap-1.5",
  sm: "h-9 px-4 text-[13px] gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
  xl: "h-14 px-8 text-base gap-2.5",
  icon: "size-10 p-0",
  "icon-sm": "size-9 p-0",
};

export default function Button({
  as,
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  fullWidth = false,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-pill font-semibold whitespace-nowrap",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200",
    "active:scale-[0.985] disabled:pointer-events-none disabled:opacity-55",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : Icon ? (
        <Icon className={size === "xs" ? "size-3.5" : "size-4"} aria-hidden="true" />
      ) : null}
      {children}
      {IconRight && !loading ? (
        <IconRight
          className={size === "xs" ? "size-3.5" : "size-4"}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  const Tag = as || "button";

  return (
    <Tag
      type={Tag === "button" ? type : undefined}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </Tag>
  );
}
