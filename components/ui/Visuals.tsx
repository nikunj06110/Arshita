"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { IconKey, Pillar } from "@/lib/site-data";
import { useReducedMotionPref } from "@/components/ui/LenisProvider";
import { Arrow, DoodleIcon, IconBubble, Sparkle, Squiggle } from "@/components/ui/Doodles";

// ── Section heading with a doodle underline ───────────────────────────
export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F6B4F] mb-2">{eyebrow}</p>
      )}
      <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#1C1C18] leading-tight">{title}</h2>
      <Squiggle color="#F2B134" className={`mt-2 w-24 h-4 ${center ? "mx-auto" : ""}`} />
      {lead && <p className="mt-3 text-base sm:text-lg text-[#424844]">{lead}</p>}
    </div>
  );
}

// ── Photo with a graceful placeholder until real photos are supplied ──
export function Photo({
  src,
  alt,
  label = "Photo coming soon",
  circle = false,
  className = "",
  position = "object-top",
  contain = false,
}: {
  src?: string | null;
  alt: string;
  label?: string;
  circle?: boolean;
  className?: string;
  position?: string;
  /** Show the whole image (no cropping), for diagrams and text-heavy pictures. */
  contain?: boolean;
}) {
  const shape = circle ? "rounded-full" : "rounded-2xl";
  return (
    <div
      className={`relative overflow-hidden ${shape} bg-gradient-to-br from-[#DCEBDD] to-[#F3EDDA] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 90vw, 40vw"
          className={`${contain ? "object-contain bg-white" : "object-cover"} ${position}`}
        />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-[#2F6B4F]/70">
          <Sparkle color="#F2B134" className="w-8 h-8" />
          {!circle && <span className="text-xs font-medium">{label}</span>}
        </div>
      )}
    </div>
  );
}

// ── Animated number ───────────────────────────────────────────────────
export function CountUp({ value, suffix = "", duration = 1900 }: { value: number; suffix?: string; duration?: number }) {
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      setN(value);
      return;
    }
    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && (run(), io.disconnect()),
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration, reduced]);

  return (
    <span ref={ref} aria-label={`${value.toLocaleString("en-IN")}${suffix}`}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

// ── Cycle diagram ─────────────────────────────────────────────────────
// Items sit on a ring. Hover, focus or tap an icon to read it; it also
// steps round on its own until someone interacts.
export function CycleDiagram({
  items,
  centerLabel,
  centerSub,
  autoplay = true,
}: {
  items: Pillar[];
  centerLabel: string;
  centerSub?: string;
  autoplay?: boolean;
}) {
  const reduced = useReducedMotionPref();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (!autoplay || reduced || touched) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), 3200);
    return () => window.clearInterval(t);
  }, [autoplay, reduced, touched, n]);

  const pos = (i: number) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return { x: 50 + 39 * Math.cos(a), y: 50 + 39 * Math.sin(a) };
  };
  const cur = items[active];
  const ap = pos(active);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <div>
      <div className="relative aspect-square w-full max-w-[440px] mx-auto">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <circle cx="50" cy="50" r="39" fill="none" stroke="#2F6B4F" strokeOpacity="0.28" strokeWidth="0.5" strokeDasharray="1.6 2.4" className="cycle-ring" />
          <circle cx="50" cy="50" r="26" fill="#FFFFFF" stroke="#DCEBDD" strokeWidth="0.8" />
          <line x1={50 + (ap.x - 50) * (27 / 39)} y1={50 + (ap.y - 50) * (27 / 39)} x2={ap.x} y2={ap.y} stroke={cur.color} strokeWidth="0.9" strokeLinecap="round" style={{ transition: "all 300ms ease" }} />
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[46%] text-center px-1">
          <p className="font-display font-bold text-[0.8rem] sm:text-base leading-tight text-[#1C1C18]">{cur.title}</p>
          <p className="mt-1 text-[0.62rem] sm:text-xs leading-snug text-[#424844] line-clamp-3">{cur.short}</p>
        </div>

        {items.map((it, i) => {
          const p = pos(i);
          const on = i === active;
          return (
            <button
              key={it.id}
              type="button"
              aria-label={it.title}
              aria-pressed={on}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              style={{ left: `${p.x}%`, top: `${p.y}%`, borderColor: on ? it.color : "transparent", color: it.color, backgroundColor: `color-mix(in srgb, ${it.color} ${on ? 22 : 13}%, white)` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[15%] aspect-square rounded-full border-2 flex items-center justify-center transition-transform duration-200 cursor-pointer ${on ? "scale-[1.18] shadow-md" : "hover:scale-110"}`}
            >
              <DoodleIcon icon={it.icon} className="w-[46%] h-[46%]" />
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 mx-auto max-w-md rounded-2xl bg-white border border-[#1C1C18]/10 px-4 py-3 text-center text-sm text-[#1C1C18] min-h-[4.5rem] flex items-center justify-center"
        style={{ borderTop: `3px solid ${cur.color}` }}
      >
        <p>
          <span className="font-bold">{cur.title}. </span>
          <span className="text-[#424844]">{cur.detail}</span>
        </p>
      </div>
      {centerLabel && (
        <p className="sr-only">
          {centerLabel}. {centerSub}
        </p>
      )}
    </div>
  );
}

// ── Flow diagram (steps joined by arrows) ─────────────────────────────
export function FlowSteps({
  steps,
}: {
  steps: { title: string; text?: string; icon: IconKey; color: string }[];
}) {
  return (
    <ol className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-0">
      {steps.map((s, i) => (
        <React.Fragment key={s.title}>
          <li className="flex-1 flex md:flex-col items-center md:text-center gap-3 md:gap-2 rounded-2xl bg-white border border-[#1C1C18]/10 p-4">
            <span className="relative">
              <IconBubble icon={s.icon} color={s.color} size="w-12 h-12" iconClass="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#1F4A38] text-white text-[0.65rem] font-bold flex items-center justify-center">
                {i + 1}
              </span>
            </span>
            <span>
              <span className="block font-display font-bold text-[#1C1C18] leading-tight">{s.title}</span>
              {s.text && <span className="block mt-1 text-xs text-[#424844] leading-snug">{s.text}</span>}
            </span>
          </li>
          {i < steps.length - 1 && (
            <li aria-hidden="true" className="flex items-center justify-center md:px-1">
              <Arrow color="#F2B134" className="hidden md:block w-9 h-5" />
              <ChevronDown className="md:hidden w-5 h-5 text-[#F2B134]" />
            </li>
          )}
        </React.Fragment>
      ))}
    </ol>
  );
}

// ── Reveal-on-hover/tap block ─────────────────────────────────────────
// Hover (desktop) or tap (phone) opens the details; children may hold links.
export function HoverBlock({
  icon,
  color,
  title,
  images,
  children,
}: {
  icon: IconKey;
  color: string;
  title: string;
  images?: string[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="rounded-2xl bg-white border border-[#1C1C18]/10 transition-shadow hover:shadow-md"
      style={{ borderTop: `3px solid ${color}` }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-4 flex items-center gap-3 cursor-pointer"
      >
        {images && images.length > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={images[0]} alt="" className="w-16 h-16 shrink-0 rounded-xl object-cover object-center bg-[#FAF6EA] border border-[#1C1C18]/10" />
        ) : (
          <IconBubble icon={icon} color={color} size="w-11 h-11" />
        )}
        <span className="flex-1 font-display font-bold text-[#1C1C18] leading-snug">{title}</span>
        <ChevronDown className={`w-4 h-4 text-[#2F6B4F] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4 text-sm text-[#424844] leading-snug">
            {images && images.length > 0 && (
              <div className={`mb-3 grid gap-2 ${images.length > 1 ? "grid-cols-2" : ""}`}>
                {images.map((src, i) => (
                  <Photo key={src} src={src} alt={`${title}, illustration ${i + 1}`} position="object-center" contain className="w-full aspect-[4/3]" />
                ))}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
