"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT, SITE_INFO } from "@/lib/content";
import { ActionButton } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#273E31] flex items-center py-8 sm:py-10 lg:py-12"
    >
      {/* Full-bleed background video */}
      <video
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        src="/mental%20health%20matters%203.mp4"
        poster="/images/hero-founder.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      {/* Readability overlay (theme-coloured) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-7 sm:gap-10 md:gap-12 lg:gap-16">
          {/* Left Copy & Actions */}
          <div className="w-full md:w-7/12 text-center md:text-left">
            <h1 className="font-display font-bold text-[1.95rem] sm:text-5xl lg:text-[3.35rem] leading-[1.1] !text-white max-w-[18ch] drop-shadow-sm mx-auto md:mx-0">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-3.5 sm:mt-5 text-[0.95rem] sm:text-lg text-white/90 max-w-[52ch] mx-auto md:mx-0 leading-relaxed">
              {HERO_CONTENT.subtext}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
              <ActionButton
                asChild
                variant="primary"
                className="px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base !bg-[#F2B134] !text-[#1C1C18] hover:!bg-[#E5A424]"
              >
                <Link href="/book">{HERO_CONTENT.primaryCta}</Link>
              </ActionButton>

              <ActionButton
                asChild
                variant="secondary"
                className="px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base bg-[#FFFFFF]/92 hover:bg-[#FFFFFF]"
              >
                <Link href="/services">{HERO_CONTENT.secondaryCta}</Link>
              </ActionButton>
            </div>
          </div>

          {/* Right Circular Founder Portrait */}
          <div className="w-full md:w-5/12 flex justify-center md:justify-end">
            <div className="relative">
              {/* Outer concentric breathing halo around portrait */}
              <div
                aria-hidden="true"
                className="animate-hero-breathe-outer absolute -inset-4 sm:-inset-5 rounded-full border border-[#4C6455]/35 bg-[#CEE9D6]/25"
              />
              <div
                aria-hidden="true"
                className="animate-hero-breathe-inner absolute -inset-2 rounded-full border border-[#8FA998]/60"
              />

              <div className="relative w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full p-2 bg-[#CEE9D6] ring-2 ring-[#4C6455]/40">
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#FAF6EA]">
                  <Image
                    src="/images/hero-founder.jpg"
                    alt={`${SITE_INFO.founderName}, RCI-licensed Clinical Psychologist`}
                    fill
                    priority
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 304px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
