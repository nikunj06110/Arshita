import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSESSMENTS } from "@/lib/site-data";
import { IconBubble } from "@/components/ui/Doodles";
import { Photo } from "@/components/ui/Visuals";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Assessments | Mental Health Matters",
  description: "Psychometric, personality, career, ADHD, OCD and emotional & behavioural assessments.",
};

export default function AssessmentsPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Assessments" title="Understand the full picture" lead="Choose an assessment to see what it includes." />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ASSESSMENTS.map((a) => (
            <li key={a.slug}>
              <Link href={`/assessments/${a.slug}`} className="group block h-full rounded-2xl bg-white border border-[#1C1C18]/10 overflow-hidden hover:shadow-lg transition-shadow" style={{ borderTop: `4px solid ${a.color}` }}>
                {/* TODO: replace with real assessment photos via the `src` prop */}
                <Photo alt={a.title} label={a.title} className="h-36 !rounded-none" />
                <div className="p-4 flex items-center gap-3">
                  <IconBubble icon={a.icon} color={a.color} size="w-10 h-10" />
                  <span className="flex-1 font-display font-bold text-[#1C1C18] leading-snug">{a.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#2F6B4F] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Not sure which assessment you need?" text="Message us and we'll point you in the right direction." />
    </PageShell>
  );
}
