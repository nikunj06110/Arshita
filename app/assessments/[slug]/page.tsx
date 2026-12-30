import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ASSESSMENTS, DOODLE_COLORS } from "@/lib/site-data";
import { IconBubble } from "@/components/ui/Doodles";
import { FlowSteps, Photo, SectionHeading } from "@/components/ui/Visuals";
import { CtaBand, PageShell } from "@/components/pages/PageShell";

export function generateStaticParams() {
  return ASSESSMENTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ASSESSMENTS.find((x) => x.slug === slug);
  return { title: a ? `${a.title} | Mental Health Matters` : "Assessments" };
}

export default async function AssessmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ASSESSMENTS.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <PageShell>
      <section className="bg-[#F3EDDA] py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/assessments" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2F6B4F]">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All assessments
          </Link>
          <div className="mt-3 flex items-center gap-4">
            <IconBubble icon={a.icon} color={a.color} size="w-14 h-14" iconClass="w-7 h-7" />
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#1C1C18] leading-tight">{a.title}</h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-6 grid grid-cols-2 gap-3 content-start">
          {(a.inside.length ? a.inside : [a.cover]).map((src, i, all) => (
            <Photo
              key={src}
              src={src}
              alt={`${a.title}, illustration ${i + 1}`}
              position="object-center"
              contain
              className={`w-full border border-[#1C1C18]/10 ${
                i === 0 && (all.length === 1 || all.length % 2 === 1) ? "col-span-2 aspect-[16/10]" : "aspect-square"
              }`}
            />
          ))}
        </div>
        <div className="md:col-span-6">
          <p className="text-[#424844] text-base sm:text-lg">{a.intro}</p>
          <h2 className="mt-6 font-display font-bold text-lg text-[#1C1C18]">Assessments include</h2>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
            {a.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl bg-white border border-[#1C1C18]/10 px-3 py-2.5 text-sm font-medium text-[#1C1C18]">
                <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: a.color }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How it works" title="From first conversation to feedback" />
          <div className="mt-7">
            <FlowSteps
              steps={[
                { title: "Consultation", text: "Share your concerns and history", icon: "message", color: DOODLE_COLORS.coral },
                { title: "Assessment", text: "Tools chosen for your needs", icon: "clipboard", color: DOODLE_COLORS.sky },
                { title: "Interpretation", text: "Findings read in clinical context", icon: "brain", color: DOODLE_COLORS.violet },
                { title: "Report & feedback", text: "Usually within 7–14 working days", icon: "file-check", color: DOODLE_COLORS.leaf },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaBand title={`Interested in ${a.title.toLowerCase()}?`} />
    </PageShell>
  );
}
