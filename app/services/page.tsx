import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, SERVICE_DETAILS, SESSION_FORMATS } from "@/lib/content";
import { CONCERNS, DOODLE_COLORS, type IconKey, SERVICE_PHOTOS } from "@/lib/site-data";
import { ConcernDoodle } from "@/components/ui/Doodles";
import { FlowSteps, SectionHeading } from "@/components/ui/Visuals";
import { HoverBlock } from "@/components/ui/Visuals";
import { accentFor, serviceIcon } from "@/components/ui/service-visuals";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Our Services | Mental Health Matters",
  description: "Therapy, child and adolescent care, trauma and grief support, assessments, couples and family counselling, group therapy, early intervention and parent guidance.",
};

const FORMAT_ICON: Record<string, IconKey> = { "map-pin": "building", video: "monitor", phone: "message" };

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Our Services" title="Support that fits you" />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-start">
          {SERVICES.map((s) => (
            <div key={s.id} id={s.id} className="scroll-mt-24">
              <HoverBlock icon={serviceIcon(s.id)} color={accentFor(s.id)} title={s.title} images={SERVICE_PHOTOS[s.id]}>
                <p>{SERVICE_DETAILS[s.id].description}</p>
                <Link href={`/book?service=${s.id}`} className="mt-2 inline-flex items-center gap-1 font-semibold text-[#2F6B4F]">
                  Book this <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </HoverBlock>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What we support" title="Areas of concern" />
          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-5">
            {CONCERNS.map((c, i) => (
              <li key={c.id} className="group flex flex-col items-center gap-2 rounded-2xl bg-[#FAF6EA] border border-[#1C1C18]/8 py-5 px-2 text-center transition-transform hover:-translate-y-1">
                <ConcernDoodle id={c.id} color={c.color} className={`w-14 h-14 sm:w-16 sm:h-16 ${i % 2 ? "animate-tag-a" : "animate-tag-b"}`} />
                <span className="text-sm font-bold text-[#1C1C18] leading-tight">{c.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-sm text-[#424844]">…and more. Concerns are not limited to this list.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="Session formats" title="Choose what feels comfortable" />
        <div className="mt-7">
          <FlowSteps
            steps={SESSION_FORMATS.map((f, i) => ({
              title: f.title,
              text: f.detail,
              icon: FORMAT_ICON[f.icon],
              color: [DOODLE_COLORS.leaf, DOODLE_COLORS.sky, DOODLE_COLORS.sun][i],
            }))}
          />
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
