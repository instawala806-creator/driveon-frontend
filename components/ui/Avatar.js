import { cn, initials } from "@/lib/utils";

const TONES = [
  "bg-accent-soft text-ink",
  "bg-ink text-white",
  "bg-success-soft text-success",
  "bg-info-soft text-info",
  "bg-cream-deep text-ink",
];

/** Deterministic tone so the same person always gets the same colour. */
function toneFor(name) {
  const sum = String(name || "")
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return TONES[sum % TONES.length];
}

export default function Avatar({ name, size = "md", className, tone }) {
  const dimension = {
    xs: "size-7 text-[10px]",
    sm: "size-9 text-[11px]",
    md: "size-10 text-xs",
    lg: "size-12 text-sm",
    xl: "size-16 text-lg",
  }[size];

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-bold tracking-wide select-none",
        dimension,
        tone || toneFor(name),
        className
      )}
      aria-hidden="true"
    >
      {initials(name) || "DO"}
    </span>
  );
}
