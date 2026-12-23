import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { COLLAB_GROUPS, WORKSHOP_THEMES } from "@/lib/site-data";
import { CycleDiagram, HoverBlock, Photo, SectionHeading } from "@/components/ui/Visuals";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Collaborate With Us | Mental Health Matters",
  description: "Schools, workplaces and healthcare institutions we have worked with, and how to partner with us.",
};

export default function CollaboratePage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Our Work & Collaborations" title="Taking mental health beyond the consulting room" lead="Schools, workplaces, healthcare institutions, families and communities: wherever people learn, work and live." />

      {/* Media */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <ul className="grid grid-cols-3 gap-3 sm:gap-5">
          {/* TODO: replace with workshop photos/videos (pink suit set) */}
          {[0, 1, 2].map((i) => (
            <li key={i}><Photo alt="Workshop moment" label="Workshop photo / video" className="aspect-[4/3] w-full" /></li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <SectionHeading eyebrow="Where we have worked" title="Our collaborations" lead="Tap a name to read more." />
        {COLLAB_GROUPS.map((g) => (
          <div key={g.id}>
            <h3 className="font-display font-bold text-lg sm:text-xl text-[#1C1C18] mb-3 flex items-center gap-2">
              <span className="w-2 h-6 rounded-full" style={{ background: g.color }} />
              {g.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              {g.items.map((it) => (
                <HoverBlock key={it.name} icon={g.icon} color={g.color} title={it.place ? `${it.name}, ${it.place}` : it.name}>
                  {it.text}
                </HoverBlock>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white border-y border-[#1C1C18]/10 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Beyond awareness" title="What our workshops explore" lead="Designed for the people in the room, never one-size-fits-all." />
          <div className="mt-8"><CycleDiagram items={WORKSHOP_THEMES} centerLabel="Workshop themes" /></div>
        </div>
      </section>

      <section className="bg-[#DCEBDD] py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl">Let&apos;s create something meaningful together.</h2>
          <p className="mt-3 text-[#424844]">A school, college, organisation, healthcare institution or community group? We would love to explore how we can work together.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${SITE_INFO.email}?subject=Partnership%20enquiry`} className="inline-flex items-center gap-2 rounded-full bg-[#2F6B4F] text-white font-bold px-6 py-3 text-sm hover:bg-[#245640]">
              <Mail className="w-4 h-4" aria-hidden="true" /> Partner With Us
            </a>
            <Link href="/contact" className="inline-flex items-center rounded-full bg-white border border-[#2F6B4F]/40 text-[#1F4A38] font-bold px-6 py-3 text-sm hover:bg-[#FAF6EA]">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
