"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import CarImage from "@/components/ui/CarImage";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export default function CarGallery({ images = [], alt, availability, category }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const safe = images.length ? images : [null];

  const go = (next) => setIndex((next + safe.length) % safe.length);

  return (
    <>
      <div className="grid gap-3">
        {/* Main frame ------------------------------------------------ */}
        <div className="relative overflow-hidden rounded-panel border border-line bg-surface p-2.5">
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <CarImage
                  src={safe[index]}
                  alt={`${alt} — photo ${index + 1} of ${safe.length}`}
                  width={1400}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  rounded="rounded-[18px]"
                  className="aspect-4/3 w-full sm:aspect-16/11"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <Badge variant="ink">{category}</Badge>
              <Badge status={availability} dot className="bg-surface/95 backdrop-blur-sm">
                {availability}
              </Badge>
            </div>

            <button
              type="button"
              onClick={() => setLightbox(true)}
              aria-label="Open full-size photo"
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition hover:bg-surface"
            >
              <Expand className="size-4" />
            </button>

            {safe.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-4 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition hover:bg-surface"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-4 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition hover:bg-surface"
                >
                  <ChevronRight className="size-4" />
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Thumbnails -------------------------------------------------- */}
        {safe.length > 1 ? (
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {safe.map((image, i) => (
              <button
                key={`${image}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "shrink-0 overflow-hidden rounded-[14px] border-2 p-0.5 transition",
                  i === index
                    ? "border-ink"
                    : "border-transparent hover:border-line-strong"
                )}
              >
                <CarImage
                  src={image}
                  alt=""
                  width={320}
                  height={220}
                  rounded="rounded-[11px]"
                  className="h-20 w-28 sm:h-24 sm:w-36"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Lightbox ------------------------------------------------------- */}
      <AnimatePresence>
        {lightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] grid place-items-center bg-ink/90 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close photo viewer"
              className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <CarImage
                src={safe[index]}
                alt={`${alt} — enlarged photo`}
                width={1800}
                height={1200}
                rounded="rounded-panel"
                className="aspect-16/11 w-full"
              />
              {safe.length > 1 ? (
                <div className="mt-4 flex items-center justify-center gap-2">
                  {safe.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Photo ${i + 1}`}
                      className={cn(
                        "h-2 rounded-pill transition-all",
                        i === index ? "w-7 bg-accent" : "w-2 bg-white/35"
                      )}
                    />
                  ))}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
