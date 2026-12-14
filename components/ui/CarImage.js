"use client";

import { useState } from "react";
import { Car } from "lucide-react";
import { cn, unsplash } from "@/lib/utils";

/**
 * Car photography with a graceful fallback. Accepts either an Unsplash photo
 * id (from the seed data) or a full/data URL (from an admin upload preview).
 */
export default function CarImage({
  src,
  alt,
  width = 1200,
  height = 800,
  className,
  imgClassName,
  priority = false,
  sizes,
  rounded = "rounded-card",
}) {
  const [failed, setFailed] = useState(false);

  const isDirectUrl =
    typeof src === "string" &&
    (src.startsWith("http") || src.startsWith("data:") || src.startsWith("/"));
  const resolved = !src
    ? null
    : isDirectUrl
      ? src
      : unsplash(src, width, height);

  if (!resolved || failed) {
    return (
      <div
        className={cn(
          "grid place-items-center overflow-hidden bg-cream-deep",
          rounded,
          className
        )}
        role="img"
        aria-label={alt || "Vehicle image unavailable"}
      >
        <div className="flex flex-col items-center gap-2 px-4 py-6 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-accent-soft">
            <Car className="size-5 text-ink" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-semibold tracking-wide text-muted uppercase">
            DriveOn
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden bg-cream-deep", rounded, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolved}
        alt={alt || "DriveOn rental vehicle"}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        sizes={sizes}
        onError={() => setFailed(true)}
        className={cn("size-full object-cover", imgClassName)}
      />
    </div>
  );
}
