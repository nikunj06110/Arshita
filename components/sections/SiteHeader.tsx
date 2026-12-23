"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useReducedMotionPref } from "@/components/ui/LenisProvider";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { SITE_INFO } from "@/lib/content";
import { ActionButton } from "@/components/ui/MotionPrimitives";

export interface NavChild {
  label: string;
  href: string;
}
export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Services",
    href: "/services",
    children: SERVICES.map((s) => ({ label: s.title, href: `/services#${s.id}` })),
  },
  { label: "Assessments", href: "/assessments" },
  {
    label: "Careers",
    href: "/careers/training-internships",
    children: [
      { label: "Training & Internships", href: "/careers/training-internships" },
      { label: "Supervision", href: "/careers/supervision" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Blogs", href: "/blogs" },
  { label: "Collaborate", href: "/collaborate" },
  { label: "Contact Us", href: "/contact" },
];

/** Logo mark: a heart that sprouts a leaf, with a small spark. Same artwork as /logo.svg. */
export function BrandMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="30" fill="#2F6B4F" />
      <circle cx="32" cy="32" r="26" fill="#FAF6EA" />
      <path d="M32 50C14 39 11 29 14.5 23c3.5-6.5 12-6.5 17.5 0 5.5-6.5 14-6.5 17.5 0C53 29 50 39 32 50Z" fill="#E8707F" opacity=".92" />
      <path d="M32 47V30" stroke="#FAF6EA" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 38c4-1 7-4 7.5-8M32 34c-4-1-6.5-3.5-7-7" stroke="#FAF6EA" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M46 10c.7 3.5 1.8 4.6 5.3 5.3-3.5.7-4.6 1.8-5.3 5.3-.7-3.5-1.8-4.6-5.3-5.3 3.5-.7 4.6-1.8 5.3-5.3Z" fill="#F2B134" />
    </svg>
  );
}

export function WhatsAppGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23s-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="w-10 h-10 shrink-0" />
      <span className="leading-none">
        <span className={`block font-display font-extrabold text-[1.05rem] tracking-tight ${light ? "text-[#FAF6EA]" : "text-[#1F4A38]"}`}>
          Mental Health Matters
        </span>
        <span className={`block mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${light ? "text-[#DCEBDD]" : "text-[#2F6B4F]"}`}>
          RCI Licensed Psychologists
        </span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const pathname = usePathname();
  const reduced = useReducedMotionPref();
  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("#")[0]) ||
    !!item.children?.some((c) => pathname.startsWith(c.href.split("#")[0]));

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EA]/95 backdrop-blur-md border-b border-[#1C1C18]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[4.25rem] flex items-center justify-between gap-4">
        <Link href="/" aria-label="Mental Health Matters, home" className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            const cls = `relative isolate inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              active ? "text-[#1F4A38]" : "text-[#424844] hover:text-[#1F4A38] hover:bg-[#DCEBDD]/60"
            }`;
            const pill = active && (
              <motion.span
                layoutId="nav-pill"
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-[#DCEBDD]"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
              />
            );
            if (!item.children) {
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cls}>
                  {pill}
                  {item.label}
                </Link>
              );
            }
            return (
              <div key={item.label} className="relative group">
                <Link href={item.href} className={cls}>
                  {pill}
                  {item.label}
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                </Link>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2 z-50">
                  <ul className={`rounded-2xl bg-white border border-[#1C1C18]/10 shadow-lg p-2 ${item.children.length > 4 ? "w-[34rem] grid grid-cols-2" : "w-64"}`}>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#1C1C18] hover:bg-[#DCEBDD]/70">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white hover:brightness-95 transition"
          >
            <WhatsAppGlyph className="w-5 h-5" />
          </a>
          <div className="hidden sm:block xl:hidden 2xl:block">
            <ActionButton asChild variant="primary" className="px-5 py-2.5 text-sm whitespace-nowrap">
              <Link href="/book">Book a Session</Link>
            </ActionButton>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((p) => !p)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#1C1C18] hover:bg-[#F3EDDA] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="xl:hidden border-t border-[#1C1C18]/10 bg-[#FAF6EA] px-4 py-3 max-h-[calc(100svh-4.25rem)] overflow-y-auto">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={mobileSub === item.label}
                      onClick={() => setMobileSub((v) => (v === item.label ? null : item.label))}
                      className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-[#1C1C18] hover:bg-[#F3EDDA]"
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileSub === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {mobileSub === item.label && (
                      <ul className="ml-3 pl-3 border-l-2 border-[#DCEBDD] mb-1">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-[#424844] hover:bg-[#F3EDDA]">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(item) ? "page" : undefined}
                    className={`block px-3 py-3 rounded-lg text-base font-semibold hover:bg-[#F3EDDA] ${isActive(item) ? "text-[#2F6B4F]" : "text-[#1C1C18]"}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="pt-3 sm:hidden">
            <ActionButton asChild variant="primary" className="w-full px-5 py-3 text-sm">
              <Link href="/book" onClick={() => setMobileOpen(false)}>Book a Session</Link>
            </ActionButton>
          </div>
        </nav>
      )}
    </header>
  );
}
