import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/*
 * The brand mark is public/Logo.png — a yellow car with near-black windows and
 * wheels on transparency, so it sits straight on white or cream. On dark
 * surfaces the dark details would disappear, so there it gets a frosted tile.
 * Sized at 4x the rendered width so Next serves a crisp retina variant.
 */
export default function Logo({
  href = "/",
  className,
  compact = false,
  tone = "ink",
  subtitle,
}) {
  const light = tone === "light";

  const content = (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid h-9 w-11 shrink-0 place-items-center",
          light && "rounded-[11px] bg-white/10 px-1 ring-1 ring-white/15"
        )}
      >
        <Image
          src="/Logo.png"
          alt=""
          width={176}
          height={117}
          priority
          className="h-auto w-full object-contain"
        />
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-[21px] font-extrabold tracking-[-0.015em] uppercase",
              light ? "text-white" : "text-ink"
            )}
          >
            <span className="border-b-[3px] border-accent pb-0.5">Drive</span>
            <span className="text-accent-strong">On</span>
          </span>
          {subtitle ? (
            <span
              className={cn(
                "mt-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase",
                light ? "text-white/60" : "text-muted"
              )}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="DriveOn — home" className="inline-flex">
      {content}
    </Link>
  );
}
