import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/content";
import { CAREER_PHOTOS, SUPERVISION_AREAS } from "@/lib/site-data";
import { CycleDiagram, Photo, SectionHeading } from "@/components/ui/Visuals";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Supervision | Mental Health Matters",
  description: "Clinical supervision for psychologists, trainees and mental health professionals.",
};

// Every image dropped into public/images/supervision shows up here automatically.
function supervisionImages(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "supervision");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort()
      .map((f) => `/images/supervision/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

export default function SupervisionPage() {
  const images = supervisionImages();
  return (
    <PageShell>
      <PageHeader eyebrow="Careers · Supervision" title="Self reflection leads to better growth" lead="Supervision gives mental health professionals a space to reflect on their work, discuss clinical challenges and strengthen their therapeutic skills." />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="Areas of supervision" title="Eight areas, one practice" lead="Tap or hover an icon." />
        <div className="mt-8"><CycleDiagram items={SUPERVISION_AREAS} centerLabel="Areas of supervision" /></div>
      </section>

      {images.length > 0 && (
        <section aria-label="Supervision sessions" className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="In practice" title="Supervision sessions" />
            <ul className="mt-8 columns-2 md:columns-3 gap-3 sm:gap-4 [&>li]:mb-3 sm:[&>li]:mb-4">
              {images.map((src, i) => (
                <li key={src} className="break-inside-avoid overflow-hidden rounded-2xl bg-[#DCEBDD]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Supervision session photo ${i + 1}`} loading="lazy" className="w-full h-auto block" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-[#FAF6EA] py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <Photo src={CAREER_PHOTOS.supervision} alt="A psychologist leading a supervision group" position="object-center" contain className="w-full aspect-[4/5] max-w-sm mx-auto" />
          <div className="text-center md:text-left">
            <SectionHeading center={false} eyebrow="Who can apply?" title="Clinical psychologists, psychology trainees and mental health professionals" lead="Seeking professional guidance." />
          </div>
        </div>
      </section>

      <CtaBand title="Start supervision" text={`Email ${SITE_INFO.email} or message us on WhatsApp.`} />
    </PageShell>
  );
}
