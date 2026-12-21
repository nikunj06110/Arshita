import React from "react";
import { ChevronDown } from "lucide-react";
import type { PolicyDoc } from "@/lib/site-data";
import { DOODLE_COLORS } from "@/lib/site-data";
import { IconBubble } from "@/components/ui/Doodles";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

const COLORS = Object.values(DOODLE_COLORS);

export function PolicyPage({ doc, glance }: { doc: PolicyDoc; glance?: React.ReactNode }) {
  return (
    <PageShell>
      <PageHeader eyebrow="Policies" title={doc.title} />
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="space-y-2 text-[#424844] max-w-[70ch]">
          {doc.lead.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>

        {glance && <div className="mt-8">{glance}</div>}

        <p className="mt-8 text-sm font-semibold text-[#2F6B4F]">Tap a section to read it.</p>
        <div className="mt-3 grid gap-3">
          {doc.sections.map((sec, i) => (
            <details key={sec.title} className="group rounded-2xl bg-white border border-[#1C1C18]/10 open:shadow-sm">
              <summary className="list-none flex items-center gap-3 p-4 cursor-pointer [&::-webkit-details-marker]:hidden">
                <IconBubble icon={sec.icon} color={COLORS[i % COLORS.length]} size="w-10 h-10" />
                <span className="flex-1 font-display font-bold text-[#1C1C18] leading-snug">
                  <span className="text-[#2F6B4F] mr-1.5">{i + 1}.</span>
                  {sec.title}
                </span>
                <ChevronDown className="w-4 h-4 text-[#2F6B4F] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="px-4 pb-4 pl-[4.25rem] text-sm sm:text-base text-[#424844]">
                {sec.intro && <p className="mb-2">{sec.intro}</p>}
                <ul className="list-disc pl-5 space-y-1.5 marker:text-[#2F6B4F]">
                  {sec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-8 text-[#424844]">{doc.closing}</p>
      </section>
    </PageShell>
  );
}
