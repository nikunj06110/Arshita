"use client";

import React, { useState } from "react";
import {
  Brain,
  Calendar,
  ChevronDown,
  MessageCircle,
  PhoneCall,
  Users,
  Video,
} from "lucide-react";
import { FAQS, SITE_INFO, type FaqItem } from "@/lib/content";
import { ActionButton, ScrollReveal } from "@/components/ui/MotionPrimitives";

function FaqIcon({
  icon,
  open,
}: {
  icon: FaqItem["icon"];
  open: boolean;
}) {
  const cls = `w-5 h-5 shrink-0 transition-colors duration-200 ${
    open ? "text-[#2F6B4F]" : "text-[#4C6455]"
  }`;
  switch (icon) {
    case "calendar":
      return <Calendar className={cls} aria-hidden="true" />;
    case "video":
      return <Video className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "brain":
      return <Brain className={cls} aria-hidden="true" />;
  }
}

export function FaqSection({ showHeading = true }: { showHeading?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <section
        id="faq"
        className="bg-[#FAF6EA] border-t border-[#1C1C18]/10 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {showHeading && (
          <ScrollReveal className="text-center">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C1C18]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#424844]">
              Clear answers to help you feel comfortable before your first visit.
            </p>
          </ScrollReveal>
          )}

          <div className={showHeading ? "mt-10 space-y-3.5" : "space-y-3.5"}>
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div
                  key={faq.id}
                  className={`rounded-lg border transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#CEE9D6] border-[#1C1C18]/20 border-l-4 border-l-[#2F6B4F]"
                      : "bg-[#FFFFFF] border-[#1C1C18]/14 hover:bg-[#CEE9D6]/60"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer rounded-lg"
                    >
                      <span className="flex items-center gap-3.5">
                        <FaqIcon icon={faq.icon} open={isOpen} />
                        <span className="font-display font-bold text-base sm:text-lg text-[#1C1C18]">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1C1C18]/70 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#2F6B4F]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 sm:px-6 sm:pb-6 pl-14 sm:pl-[3.6rem] text-sm sm:text-base text-[#1C1C18]/90 leading-relaxed max-w-[65ch]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section
        id="contact"
        className="bg-[#FFFFFF] border-t border-[#1C1C18]/10 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="rounded-lg bg-[#CEE9D6] border border-[#1C1C18]/15 px-6 py-10 sm:px-12 sm:py-12 text-center">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1C1C18]">
              Ready to Begin?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#424844] max-w-xl mx-auto">
              Call or message our team and we will help you find the right support.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <ActionButton
                asChild
                variant="primary"
                className="w-full sm:w-auto px-7 py-3.5 text-base"
              >
                <a href={SITE_INFO.phoneHref}>
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </ActionButton>

              <ActionButton
                asChild
                variant="secondary"
                className="w-full sm:w-auto px-7 py-3.5 text-base bg-[#FFFFFF] hover:bg-white"
              >
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
