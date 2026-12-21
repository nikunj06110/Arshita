"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { TESTIMONIALS } from "@/lib/content";
import { useReducedMotionPref } from "@/components/ui/LenisProvider";
import { ActionButton, ScrollReveal } from "@/components/ui/MotionPrimitives";

const TRUNCATE_LIMIT = 128;

function truncateQuote(text: string): { preview: string; truncated: boolean } {
  if (text.length <= TRUNCATE_LIMIT) {
    return { preview: text, truncated: false };
  }
  const sliced = text.slice(0, TRUNCATE_LIMIT);
  const lastSpace = sliced.lastIndexOf(" ");
  return {
    preview: `${sliced.slice(0, lastSpace > 80 ? lastSpace : TRUNCATE_LIMIT)}...`,
    truncated: true,
  };
}

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || paused || expanded) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, expanded]);

  const current = TESTIMONIALS[activeIdx];
  const { preview, truncated } = truncateQuote(current.quote);

  const selectSlide = (idx: number) => {
    setExpanded(false);
    setActiveIdx((idx + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#FFFFFF] border-t border-[#1C1C18]/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2
            id="testimonials-heading"
            className="font-display font-bold text-3xl sm:text-4xl text-[#1C1C18]"
          >
            Words of Trust
          </h2>
        </ScrollReveal>

        <div
          className="mt-10 rounded-lg bg-[#CEE9D6] border border-[#1C1C18]/15 border-t-4 border-t-[#2F6B4F] p-7 sm:p-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
            >
              {/* Animated rust star fill */}
              <div
                className="flex items-center gap-1.5"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, starIdx) => (
                  <motion.span
                    key={`${current.id}-star-${starIdx}`}
                    initial={reducedMotion ? false : { scale: 0.6, opacity: 0.2 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.24,
                      delay: reducedMotion ? 0 : starIdx * 0.06,
                    }}
                  >
                    <Star
                      className="w-5 h-5 text-[#2F6B4F] fill-[#2F6B4F]"
                      aria-hidden="true"
                    />
                  </motion.span>
                ))}
              </div>

              <blockquote className="mt-5 font-display text-lg sm:text-xl text-[#1C1C18] leading-relaxed max-w-[60ch]">
                “{expanded ? current.quote : preview}”
              </blockquote>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-semibold text-[#1C1C18]">
                  — {current.author}
                </p>

                {truncated && (
                  <ActionButton
                    type="button"
                    variant="ghost"
                    onClick={() => setExpanded((prev) => !prev)}
                    className="px-4 py-1.5 text-xs sm:text-sm bg-[#FAF6EA]/80 hover:bg-[#FAF6EA]"
                  >
                    {expanded ? "Show less" : "Read more"}
                  </ActionButton>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Accessible carousel controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <ActionButton
            type="button"
            variant="ghost"
            aria-label="Previous testimonial"
            onClick={() => selectSlide(activeIdx - 1)}
            className="w-9 h-9 p-0 bg-[#CEE9D6]/60 hover:bg-[#CEE9D6]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </ActionButton>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Testimonial ${idx + 1} of ${TESTIMONIALS.length}`}
                  onClick={() => selectSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "w-7 bg-[#2F6B4F]"
                      : "w-2.5 bg-[#8FA998] hover:bg-[#4C6455]"
                  }`}
                />
              );
            })}
          </div>

          <ActionButton
            type="button"
            variant="ghost"
            aria-label="Next testimonial"
            onClick={() => selectSlide(activeIdx + 1)}
            className="w-9 h-9 p-0 bg-[#CEE9D6]/60 hover:bg-[#CEE9D6]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
