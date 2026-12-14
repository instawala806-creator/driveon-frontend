"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function FAQ({ faqs, compact = false }) {
  const [open, setOpen] = useState(0);

  return (
    <section className={compact ? "py-10" : "py-16 sm:py-20 lg:py-24"}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Questions, answered properly"
                description="Everything about documents, deposits, kilometre limits and cancellations — written out in full, not buried in terms."
              />
              <div className="mt-8 rounded-card border border-line bg-surface p-6">
                <span className="grid size-11 place-items-center rounded-full bg-accent-soft">
                  <MessageCircle className="size-5 text-ink" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[16px] font-bold text-ink">
                  Still not sure?
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Our team answers from 7 AM to 11 PM, every day. Ask us anything
                  before you commit to a booking.
                </p>
                <Button href="/contact" variant="outline" size="sm" className="mt-5">
                  Talk to the team
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
              {faqs.map((faq, index) => {
                const isOpen = open === index;
                return (
                  <div key={faq.q}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-cream/60 sm:px-6"
                      >
                        <span
                          className={cn(
                            "text-[15px] leading-snug font-bold transition-colors",
                            isOpen ? "text-ink" : "text-ink-soft"
                          )}
                        >
                          {faq.q}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-45 border-ink bg-ink text-white"
                              : "border-line text-muted"
                          )}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted sm:px-6">
                            {faq.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
