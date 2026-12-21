import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { FooterSection } from "@/components/sections/FooterSection";
import { WhatsAppGlyph } from "@/components/sections/SiteHeader";
import { Flower, Sparkle, Squiggle } from "@/components/ui/Doodles";
import { DOODLE_COLORS } from "@/lib/site-data";
import { SITE_INFO } from "@/lib/content";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF6EA] text-[#1C1C18]">
      <SiteHeader />
      <main>{children}</main>
      <FooterSection />
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#F3EDDA] py-9 sm:py-14">
      <Sparkle color={DOODLE_COLORS.sun} className="absolute right-6 top-5 w-10 h-10 sm:w-14 sm:h-14 animate-tag-a" />
      <Flower color={DOODLE_COLORS.coral} className="hidden sm:block absolute right-28 bottom-4 w-12 h-12 animate-tag-b" />
      <Squiggle color={DOODLE_COLORS.leaf} className="hidden md:block absolute left-1/2 bottom-3 w-28 h-5 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B4F] mb-2">{eyebrow}</p>}
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#1C1C18] max-w-[22ch] leading-[1.1]">{title}</h1>
        {lead && <p className="mt-3 text-base sm:text-lg text-[#424844] max-w-[56ch] leading-relaxed">{lead}</p>}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to begin?",
  text = "Book a session or message us on WhatsApp.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-[#1F4A38] text-white py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl !text-white">{title}</h2>
          <p className="mt-1 text-[#DCEBDD]">{text}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-semibold px-5 py-3 text-sm hover:brightness-95">
            <WhatsAppGlyph className="w-5 h-5" /> WhatsApp
          </a>
          <Link href="/book" className="inline-flex items-center rounded-full bg-[#FAF6EA] text-[#1F4A38] font-semibold px-5 py-3 text-sm hover:bg-white">
            Book a Session
          </Link>
        </div>
      </div>
    </section>
  );
}
