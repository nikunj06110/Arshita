import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/content";
import { CAREER_PHOTOS, DOODLE_COLORS, INTERNSHIP_FORMATS, TRAINING_LEARN, WORKSHOP_THERAPIES } from "@/lib/site-data";
import { CycleDiagram, Photo, SectionHeading } from "@/components/ui/Visuals";
import { IconBubble } from "@/components/ui/Doodles";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Training & Internships | Mental Health Matters",
  description: "Training and internship programmes that help psychology students move from textbooks to clinical practice.",
};

export default function TrainingPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Careers · Training & Internships" title="From textbooks to clinical practice" lead="Our programmes help psychology students bridge the gap between academic learning and practical application." />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="What you will learn" title="Six skills, one cycle" lead="Tap or hover an icon." />
        <div className="mt-8"><CycleDiagram items={TRAINING_LEARN} centerLabel="What you will learn" /></div>
      </section>

      <section className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Formats" title="Choose how you train" />
          <ul className="mt-7 grid grid-cols-3 gap-3 sm:gap-6">
            {INTERNSHIP_FORMATS.map((f, i) => (
              <li key={f.id} className="flex flex-col items-center gap-2 rounded-2xl bg-[#FAF6EA] py-5">
                <IconBubble icon={f.icon} color={[DOODLE_COLORS.sky, DOODLE_COLORS.leaf, DOODLE_COLORS.sun][i]} size="w-14 h-14" iconClass="w-7 h-7" />
                <span className="font-display font-bold text-[#1C1C18]">{f.title}</span>
                <span className="text-xs text-[#424844]">internship</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <p className="text-sm font-bold text-[#1C1C18]">Workshops on therapies</p>
            <ul className="mt-2 flex justify-center gap-2 flex-wrap">
              {WORKSHOP_THERAPIES.map((t) => (
                <li key={t} className="rounded-full bg-[#DCEBDD] text-[#1F4A38] font-bold px-4 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF6EA] py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <Photo src={CAREER_PHOTOS.internship} alt="Interns and a supervisor discussing cases around a table" position="object-center" contain className="w-full aspect-[5/4] max-w-md mx-auto" />
          <div className="text-center md:text-left">
            <SectionHeading center={false} eyebrow="Who can apply?" title="BA and MA/MSc Psychology students and psychology graduates" />
          </div>
        </div>
      </section>

      <CtaBand title="Apply for an internship" text={`Email ${SITE_INFO.email} or message us on WhatsApp.`} />
    </PageShell>
  );
}
