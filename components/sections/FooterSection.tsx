"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { POLICY_LINKS, SITE_INFO } from "@/lib/content";
import { Logo, NAV_ITEMS, WhatsAppGlyph } from "@/components/sections/SiteHeader";
import { ActionButton } from "@/components/ui/MotionPrimitives";

// lucide-react no longer ships brand marks, so these are drawn inline.
function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <path d="M14.5 21v-7.5h2.6l.5-3.2h-3.1V8.4c0-.9.4-1.6 1.7-1.6h1.5V4.1c-.4-.1-1.3-.2-2.3-.2-2.5 0-4 1.5-4 4.1v2.3H8.5v3.2h2.9V21" />
    </svg>
  );
}

function YoutubeGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5L10 9.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16M8 7.9v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6 1.4 0 2.2 1 2.2 2.6V16" />
    </svg>
  );
}

const ICON_LINK =
  "w-10 h-10 rounded-full bg-[#FAF6EA]/10 flex items-center justify-center text-[#FAF6EA] hover:bg-[#2F6B4F] transition-colors";

export function FooterSection() {
  return (
    <>
      <footer className="bg-[#1F3A2D] text-[#FAF6EA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pb-10 grid gap-8 md:grid-cols-[1.3fr_0.8fr_1fr_auto] md:items-start">
          {/* Brand, address, copyright */}
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display font-bold text-lg text-[#FAF6EA] rounded-md"
            >
              <Logo light />
            </Link>
            <p className="mt-3 flex items-start justify-center md:justify-start gap-2 text-sm text-[#CEE9D6]/90 max-w-xs mx-auto md:mx-0">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#CEE9D6]/80">
              {SITE_INFO.copyright}
            </p>
          </div>

          {/* Site links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap md:flex-col items-center md:items-start justify-center gap-x-5 gap-y-2 text-sm text-[#CEE9D6]/90"
          >
            {[...NAV_ITEMS.slice(1).filter((n) => !n.children), { label: "Services", href: "/services" }, { label: "Careers", href: "/careers/training-internships" }, { label: "Book a Session", href: "/book" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white underline-offset-4 hover:underline rounded-sm py-0.5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Policies */}
          <nav
            aria-label="Policies"
            className="flex flex-wrap md:flex-col items-center md:items-start justify-center gap-x-5 gap-y-2 text-sm text-[#CEE9D6]/90"
          >
            {POLICY_LINKS.map((doc) => (
              <Link key={doc.id} href={doc.href} className="hover:text-white underline-offset-4 hover:underline rounded-sm py-0.5">{doc.title}</Link>
            ))}
          </nav>

          {/* Contact + social */}
          <div className="flex items-center justify-center gap-3">
            <a href={SITE_INFO.email ? `mailto:${SITE_INFO.email}` : "/contact"} aria-label="Email" className={ICON_LINK}>
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href={SITE_INFO.phoneHref} aria-label="Call" className={ICON_LINK}>
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={ICON_LINK}
            >
              <InstagramGlyph />
            </a>
            <a
              href={SITE_INFO.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={ICON_LINK}
            >
              <FacebookGlyph />
            </a>
            <a
              href={SITE_INFO.youtubeHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className={ICON_LINK}
            >
              <YoutubeGlyph />
            </a>
            <a
              href={SITE_INFO.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={ICON_LINK}
            >
              <LinkedinGlyph />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA with a soft pulse ring */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
        <span
          aria-hidden="true"
          className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45"
        />
        <ActionButton
          asChild
          variant="primary"
          className="relative w-14 h-14 p-0 !bg-[#25D366] hover:!bg-[#1EBE5A]"
        >
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppGlyph className="w-7 h-7" />
          </a>
        </ActionButton>
      </div>
    </>
  );
}
