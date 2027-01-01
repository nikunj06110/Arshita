"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, SERVICE_DETAILS, SITE_INFO } from "@/lib/content";
import { ASSESSMENTS, DOODLE_COLORS, STATS, TEAM, USPS, SERVICE_PHOTOS } from "@/lib/site-data";
import { Flower, Heart, IconBubble, Leaf, Spiral, Sun } from "@/components/ui/Doodles";
import { CountUp, CycleDiagram, HoverBlock, Photo, SectionHeading } from "@/components/ui/Visuals";
import { ActionButton, ScrollReveal } from "@/components/ui/MotionPrimitives";
import { WhatsAppGlyph } from "@/components/sections/SiteHeader";
import { accentFor, serviceIcon } from "@/components/ui/service-visuals";


// Running numbers, directly under the hero.
export function StatsStrip() {
  return (
    <section aria-label="Our impact" className="relative bg-[#F3EDDA] border-b border-[#1C1C18]/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-3 gap-3 sm:gap-8">
        {STATS.map((s, i) => (
          <div key={s.id} className="text-center">
            <p className="font-display font-extrabold text-[1.55rem] sm:text-5xl text-[#1F4A38] leading-none tabular-nums">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-[0.68rem] sm:text-sm font-semibold text-[#424844] leading-tight">{s.label}</p>
            <span className="hidden sm:block mt-2 mx-auto h-1 w-10 rounded-full" style={{ background: [DOODLE_COLORS.coral, DOODLE_COLORS.sun, DOODLE_COLORS.sky][i] }} />
          </div>
        ))}
      </div>
    </section>
  );
}

// USPs as a cycle: hover / tap an icon to read it.
export function UspSection() {
  return (
    <section className="relative bg-[#FAF6EA] py-12 sm:py-16 overflow-hidden">
      <Sun color={DOODLE_COLORS.sun} className="hidden sm:block absolute left-6 top-8 w-14 h-14 opacity-80 animate-tag-a" />
      <Flower color={DOODLE_COLORS.coral} className="hidden sm:block absolute right-8 bottom-10 w-16 h-16 opacity-80 animate-tag-b" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Mental Health Matters" title="Care you can trust" lead="Tap or hover an icon." />
        <div className="mt-8">
          <CycleDiagram items={USPS} centerLabel="Why choose us" />
        </div>
      </div>
    </section>
  );
}

export function AboutSnippet() {
  return (
    <section className="bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-center">
        <ScrollReveal className="md:col-span-4 flex justify-center">
          <div className="relative">
            <Spiral color={DOODLE_COLORS.violet} className="absolute -top-5 -left-5 w-12 h-12" />
            <Photo src="/images/arshita-front.jpeg" position="object-[50%_80%]" alt="Arshita Sharma, RCI-licensed Psychologist" circle className="w-52 h-52 sm:w-60 sm:h-60 ring-4 ring-white" />
            <Heart color={DOODLE_COLORS.coral} className="absolute -bottom-3 -right-3 w-12 h-12" />
          </div>
        </ScrollReveal>
        <ScrollReveal delayMs={80} className="md:col-span-8 text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B4F]">About Mental Health Matters</p>
          <h2 className="mt-1 font-display font-bold text-2xl sm:text-4xl text-[#1C1C18] leading-tight">
            A safe space to understand yourself
          </h2>
          <p className="mt-3 text-[#424844] text-base sm:text-lg max-w-[52ch] mx-auto md:mx-0">
            A psychology practice in Gurugram, with care in person and online.
          </p>
          <div className="mt-5">
            <ActionButton asChild variant="primary" className="px-6 py-3 text-sm">
              <Link href="/about">See more about us <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
            </ActionButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function TeamPreview() {
  return (
    <section className="bg-[#FAF6EA] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our team" title="The people you'll work with" />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-8 max-w-md sm:max-w-xl mx-auto">
          {TEAM.map((m) => (
            <li key={m.id} className="text-center">
              <Photo
                src={m.photo}
                position={m.photoPos}
                alt={m.name}
                circle
                label=""
                className={`mx-auto w-20 h-20 sm:w-36 sm:h-36 ring-4 ${m.open ? "ring-dashed ring-[#F2B134]/60" : "ring-[#DCEBDD]"}`}
              />
              <p className="mt-3 font-display font-bold text-[0.8rem] sm:text-lg leading-tight text-[#1C1C18]">{m.name}</p>
              <p className="text-[0.68rem] sm:text-sm text-[#2F6B4F] font-semibold leading-tight mt-0.5">{m.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 text-center">
          <ActionButton asChild variant="secondary" className="px-6 py-3 text-sm">
            <Link href="/about#team">Meet the team <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

// A few services up front, rest on the services page.
export function ServicesPreview() {
  const shown = SERVICES.slice(0, 4);
  return (
    <section className="relative bg-[#E3EEDF] border-y border-[#1C1C18]/10 py-12 sm:py-16 overflow-hidden">
      <Leaf color={DOODLE_COLORS.leaf} className="hidden sm:block absolute right-6 top-6 w-14 h-14 opacity-70 animate-tag-c" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our services" title="How we can help" lead="Tap a card to see more." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-start">
          {shown.map((s) => (
            <HoverBlock key={s.id} icon={serviceIcon(s.id)} color={accentFor(s.id)} title={s.title} images={SERVICE_PHOTOS[s.id]}>
              <p>{SERVICE_DETAILS[s.id].description}</p>
              <Link href={`/services#${s.id}`} className="mt-2 inline-flex items-center gap-1 font-semibold text-[#2F6B4F]">
                Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </HoverBlock>
          ))}
        </div>
        <div className="mt-7 text-center">
          <ActionButton asChild variant="primary" className="px-6 py-3 text-sm">
            <Link href="/services">See all services <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

export function AssessmentsPreview() {
  return (
    <section className="bg-[#FAF6EA] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Assessments" title="Understand the full picture" />
        <ul className="mt-7 grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
          {ASSESSMENTS.map((a) => (
            <li key={a.slug}>
              <Link href={`/assessments/${a.slug}`} className="flex flex-col items-center text-center gap-2 rounded-2xl bg-white border border-[#1C1C18]/10 p-3 h-full hover:shadow-md transition-shadow">
                <IconBubble icon={a.icon} color={a.color} size="w-11 h-11" />
                <span className="text-[0.72rem] sm:text-sm font-bold text-[#1C1C18] leading-tight">{a.title.replace(" Assessments", "")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Slim contact strip (replaces the large "next step" block).
export function ConnectStrip() {
  return (
    <section className="bg-[#CFE3D2] text-[#1C1C18]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display font-bold text-lg sm:text-xl text-center sm:text-left">Have a question? Message us.</p>
        <div className="flex items-center gap-3">
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-semibold px-5 py-2.5 text-sm hover:brightness-95"
          >
            <WhatsAppGlyph className="w-5 h-5" /> WhatsApp
          </a>
          <Link href="/book" className="inline-flex items-center rounded-full bg-[#2F6B4F] text-white font-semibold px-5 py-2.5 text-sm hover:bg-[#245640]">
            Book a Session
          </Link>
        </div>
      </div>
    </section>
  );
}

