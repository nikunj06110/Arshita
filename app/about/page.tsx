import type { Metadata } from "next";
import { ARSHITA_NOTE, DOODLE_COLORS, FOUNDER_NOTE, MANSI_AREAS, TEAM } from "@/lib/site-data";
import { CtaBand, PageHeader, PageShell } from "@/components/pages/PageShell";
import { Heart, IconBubble, Sparkle, Spiral, Squiggle } from "@/components/ui/Doodles";
import { Photo, SectionHeading } from "@/components/ui/Visuals";

export const metadata: Metadata = {
  title: "About Us | Mental Health Matters",
  description: "Meet the founder and team at Mental Health Matters, RCI-licensed psychologists in Gurugram.",
};

const COLORS = Object.values(DOODLE_COLORS);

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
              <Photo src="/images/mansi-closeup.jpg" position="object-center" alt="Dr. Mansi Sharma" className="w-64 sm:w-72 aspect-[3/4] ring-4 ring-[#DCEBDD]" />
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

        <h2 className="mt-12 text-center font-display font-bold text-xl sm:text-2xl text-[#1C1C18]">Areas I can help you with</h2>
        <Squiggle color={DOODLE_COLORS.sun} className="mx-auto mt-2 w-24 h-4" />
        <ul className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          {MANSI_AREAS.map((a, i) => (
            <li key={a.label} className="flex items-center gap-3 rounded-2xl bg-white border border-[#1C1C18]/10 p-3">
              {a.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.image} alt="" className="w-16 h-16 shrink-0 rounded-xl object-cover object-center bg-[#FAF6EA] border border-[#1C1C18]/10" />
              ) : (
                <IconBubble icon={a.icon} color={COLORS[i % COLORS.length]} size="w-10 h-10" />
              )}
              <span className="text-sm font-semibold text-[#1C1C18] leading-snug">{a.label}</span>
            </li>
          ))}
        </ul>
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

      {/* Arshita's introduction */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="relative">
              <Sparkle color={DOODLE_COLORS.sun} className="absolute -top-4 -right-4 w-12 h-12" />
              <Photo src="/images/arshita-closeup.jpg" position="object-center" alt={arshita.name} circle label="" className="w-52 h-52 sm:w-60 sm:h-60 ring-4 ring-[#DCEBDD]" />
            </div>
          </div>
          <div className="md:col-span-8 text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B4F]">{arshita.name} · Licensed Psychologist</p>
            <blockquote className="mt-2 font-display font-bold text-2xl sm:text-3xl leading-snug text-[#1C1C18]">
              “{ARSHITA_NOTE.quote}”
            </blockquote>
            <p className="mt-4 text-[#424844] text-base sm:text-lg max-w-[60ch] mx-auto md:mx-0">{ARSHITA_NOTE.intro}</p>
          </div>
        </div>

        <h2 className="mt-12 text-center font-display font-bold text-xl sm:text-2xl text-[#1C1C18]">Areas I can help you with</h2>
        <Squiggle color={DOODLE_COLORS.sun} className="mx-auto mt-2 w-24 h-4" />
        <ul className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          {ARSHITA_NOTE.areas.map((a, i) => (
            <li key={a.label} className="flex items-center gap-3 rounded-2xl bg-white border border-[#1C1C18]/10 p-3">
              {a.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.image} alt="" className="w-16 h-16 shrink-0 rounded-xl object-cover object-center bg-[#FAF6EA] border border-[#1C1C18]/10" />
              ) : (
                <IconBubble icon={a.icon} color={COLORS[i % COLORS.length]} size="w-10 h-10" />
              )}
              <span className="text-sm font-semibold text-[#1C1C18] leading-snug">{a.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </PageShell>
  );
}
