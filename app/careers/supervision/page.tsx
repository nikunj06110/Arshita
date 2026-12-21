import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/content";
import { SUPERVISION_AREAS } from "@/lib/site-data";
import { CycleDiagram, SectionHeading } from "@/components/ui/Visuals";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Supervision | Mental Health Matters",
  description: "Clinical supervision for psychologists, trainees and mental health professionals.",
};

export default function SupervisionPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Careers · Supervision" title="Self reflection leads to better growth" lead="Supervision gives mental health professionals a space to reflect on their work, discuss clinical challenges and strengthen their therapeutic skills." />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="Areas of supervision" title="Eight areas, one practice" lead="Tap or hover an icon." />
        <div className="mt-8"><CycleDiagram items={SUPERVISION_AREAS} centerLabel="Areas of supervision" /></div>
      </section>

      <section className="bg-white border-y border-[#1C1C18]/10 py-10 sm:py-14 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading eyebrow="Who can apply?" title="Clinical psychologists, psychology trainees and mental health professionals" lead="Seeking professional guidance." />
        </div>
      </section>

      <CtaBand title="Start supervision" text={`Email ${SITE_INFO.email} or message us on WhatsApp.`} />
    </PageShell>
  );
}
