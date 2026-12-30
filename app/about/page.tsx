import type { Metadata } from "next";
import Link from "next/link";
import { ARSHITA_QUALIFICATIONS, PROFILE_MANSI, DOODLE_COLORS, FOUNDER_NOTE, TEAM } from "@/lib/site-data";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";
import { Heart, IconBubble, Spiral } from "@/components/ui/Doodles";
import { FlowSteps, Photo, SectionHeading } from "@/components/ui/Visuals";

export const metadata: Metadata = {
  title: "About Us | Mental Health Matters",
  description: "Meet the founder and team at Mental Health Matters, RCI-licensed psychologists in Gurugram.",
};

export default function AboutPage() {
  const arshita = TEAM[1];
  return (
    <PageShell>
      <PageHeader eyebrow="About Us" title="A safe space to understand yourself" />

      {/* Founder's note */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <Spiral color={DOODLE_COLORS.violet} className="absolute -top-5 -left-5 w-14 h-14" />
              <Photo src={PROFILE_MANSI.src} position={PROFILE_MANSI.pos} alt="Dr. Mansi Sharma" className="w-64 sm:w-72 aspect-[3/4] ring-4 ring-[#DCEBDD]" />
              <Heart color={DOODLE_COLORS.coral} className="absolute -bottom-3 -right-3 w-14 h-14" />
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B4F]">{FOUNDER_NOTE.heading}</p>
            <blockquote className="mt-2 font-display font-bold text-2xl sm:text-3xl leading-snug text-[#1C1C18]">
              {FOUNDER_NOTE.quote}
            </blockquote>
            <p className="mt-4 text-[#424844] text-base sm:text-lg max-w-[56ch]">{FOUNDER_NOTE.body}</p>
            <p className="mt-5 font-display font-bold text-xl text-[#1C1C18]">Dr. Mansi Sharma</p>
            <p className="text-[#2F6B4F] font-semibold">Founder &amp; Chief Psychologist</p>
            <p className="text-sm text-[#424844]">RCI Licensed · 12+ years of experience</p>
            {FOUNDER_NOTE.qualifications.length > 0 && (
              <ul className="mt-3 list-disc pl-5 text-sm text-[#424844]">
                {FOUNDER_NOTE.qualifications.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-10 sm:py-14 scroll-mt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our team" title="Meet the team" />
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {TEAM.map((m) => (
              <li
                key={m.id}
                className={`rounded-2xl p-5 text-center border ${m.open ? "border-dashed border-[#F2B134] bg-[#FAF6EA]" : "border-[#1C1C18]/10 bg-white"}`}
              >
                {m.video ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={m.photo ?? undefined}
                    aria-label={`${m.name}, introduction video`}
                    className="mx-auto w-full aspect-[4/5] rounded-2xl object-cover bg-[#DCEBDD]"
                  >
                    <source src={m.video} />
                  </video>
                ) : (
                  <Photo src={m.photo} position={m.photoPos} alt={m.name} circle label="" className="mx-auto w-32 h-32 ring-4 ring-[#DCEBDD]" />
                )}
                <p className="mt-3 font-display font-bold text-lg text-[#1C1C18]">{m.name}</p>
                <p className="text-sm font-semibold text-[#2F6B4F]">{m.role}</p>
                <p className="text-xs text-[#424844] mt-0.5">{m.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Arshita's qualifications as a flow */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow={arshita.name} title="Her training, step by step" />
        <div className="mt-7">
          <FlowSteps
            steps={[
              { title: "B.A. (Hons.) Psychology", text: "Delhi University", icon: "book", color: DOODLE_COLORS.sky },
              { title: "M.Sc. Clinical Psychology", text: "Christ University", icon: "graduation", color: DOODLE_COLORS.violet },
              { title: "Professional Diploma in Clinical Psychology", text: "SGT University", icon: "shield-check", color: DOODLE_COLORS.leaf },
            ]}
          />
        </div>
        <p className="sr-only">{ARSHITA_QUALIFICATIONS.join("; ")}</p>
        <div className="mt-6 text-center">
          <IconBubble icon="heart-handshake" color={DOODLE_COLORS.coral} size="w-9 h-9" iconClass="w-4 h-4" />
          <p className="mt-1 text-sm text-[#424844]">
            See our <Link href="/pricing" className="font-semibold text-[#2F6B4F] underline underline-offset-4">session fees</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
