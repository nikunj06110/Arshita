import React from "react";
import {
  BookOpen, Brain, Building2, ClipboardList, Compass, Eye, FileCheck, FlaskConical,
  GraduationCap, HeartHandshake, Lightbulb, MessageCircle, Monitor, NotebookPen, Network,
  Puzzle, Repeat, Route, Scale, ShieldCheck, Shuffle, Target, TrendingUp, Users,
} from "lucide-react";
import type { IconKey } from "@/lib/site-data";

const MAP: Record<IconKey, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "heart-handshake": HeartHandshake, flask: FlaskConical, "shield-check": ShieldCheck,
  "file-check": FileCheck, network: Network, "trending-up": TrendingUp, message: MessageCircle,
  clipboard: ClipboardList, notebook: NotebookPen, puzzle: Puzzle, scale: Scale, users: Users,
  eye: Eye, route: Route, lightbulb: Lightbulb, compass: Compass, book: BookOpen, target: Target,
  repeat: Repeat, brain: Brain, monitor: Monitor, building: Building2, shuffle: Shuffle,
  graduation: GraduationCap,
};

export function DoodleIcon({ icon, className = "w-5 h-5", strokeWidth = 1.8 }: { icon: IconKey; className?: string; strokeWidth?: number }) {
  const C = MAP[icon];
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/** Soft colour bubble holding an icon. */
export function IconBubble({ icon, color, size = "w-11 h-11", iconClass = "w-5 h-5" }: { icon: IconKey; color: string; size?: string; iconClass?: string }) {
  return (
    <span
      className={`inline-flex ${size} shrink-0 items-center justify-center rounded-full`}
      style={{ color, backgroundColor: `color-mix(in srgb, ${color} 16%, white)` }}
    >
      <DoodleIcon icon={icon} className={iconClass} />
    </span>
  );
}

type P = { className?: string; color?: string };
const base = (p: P) => ({
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: p.color ?? "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: p.className,
  "aria-hidden": true,
});

// ── Decorative doodles ───────────────────────────────────────────────
export const Squiggle = (p: P) => (
  <svg {...base(p)} viewBox="0 0 120 24"><path d="M4 12c10-14 18 14 28 0s18 14 28 0 18 14 28 0 18 14 28 0" /></svg>
);
export const Sparkle = (p: P) => (
  <svg {...base(p)}><path d="M32 6c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20Z" /></svg>
);
export const Flower = (p: P) => (
  <svg {...base(p)}><circle cx="32" cy="32" r="5" /><path d="M32 27c-6-12 6-18 0-22-6 4 6 10 0 22Zm5 5c12-6 18 6 22 0-4-6-10 6-22 0Zm-5 5c6 12-6 18 0 22 6-4-6-10 0-22Zm-5-5C15 38 9 26 5 32c4 6 10-6 22 0Z" /></svg>
);
export const Spiral = (p: P) => (
  <svg {...base(p)}><path d="M32 32c0-3 4-3 4 0s-6 5-8 0 4-10 10-8 8 10 2 16-18 4-18-8 10-22 24-18" /></svg>
);
export const Heart = (p: P) => (
  <svg {...base(p)}><path d="M32 54C10 40 6 28 10 20c4-9 16-9 22 0 6-9 18-9 22 0 4 8 0 20-22 34Z" /></svg>
);
export const Leaf = (p: P) => (
  <svg {...base(p)}><path d="M12 52C10 28 26 12 54 10c2 28-14 44-38 42M12 52C24 40 34 30 44 20" /></svg>
);
export const Sun = (p: P) => (
  <svg {...base(p)}><circle cx="32" cy="32" r="10" /><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6" /></svg>
);
export const Dots = (p: P) => (
  <svg {...base(p)} strokeWidth={5}><path d="M12 12h.01M32 12h.01M52 12h.01M12 32h.01M32 32h.01M52 32h.01M12 52h.01M32 52h.01M52 52h.01" /></svg>
);
export const Arrow = (p: P) => (
  <svg {...base(p)} viewBox="0 0 48 24"><path d="M3 14c10-10 24-10 38-2m0 0-9-6m9 6-8 8" /></svg>
);

// ── Concern doodles (one per area on the Services page) ───────────────
const CONCERN: Record<string, (p: P) => React.ReactElement> = {
  anxiety: (p) => (
    <svg {...base(p)}><path d="M10 40c-6-12 8-26 20-22 14 4 16 22 4 26-10 3-16-6-10-12 5-5 13 0 8 5" /><path d="M46 12l4 6m-12-10 1 7m18 5-7 2" /></svg>
  ),
  depression: (p) => (
    <svg {...base(p)}><path d="M18 36c-8 0-12-6-8-12s10-4 12-2c2-8 14-10 20-4 3 3 3 6 2 8 8-1 10 10 2 10H18Z" /><path d="M22 44l-3 8m13-8-3 8m13-8-3 8" /></svg>
  ),
  grief: (p) => (
    <svg {...base(p)}><path d="M32 54C10 40 6 28 10 20c3-6 10-8 16-4l-6 12 10 2-6 12" /><path d="M32 54c22-14 26-26 22-34-4-9-16-9-22 0" /></svg>
  ),
  transitions: (p) => (
    <svg {...base(p)}><path d="M32 58V34m0 0C32 22 18 22 14 12m18 22c0-12 14-12 18-22" /><path d="M8 18l6-8 8 6M42 16l8-6 6 8" /></svg>
  ),
  addiction: (p) => (
    <svg {...base(p)}><rect x="6" y="22" width="26" height="18" rx="9" transform="rotate(-20 19 31)" /><rect x="30" y="26" width="26" height="18" rx="9" transform="rotate(-20 43 35)" /></svg>
  ),
  "self-awareness": (p) => (
    <svg {...base(p)}><ellipse cx="32" cy="28" rx="20" ry="22" /><circle cx="32" cy="24" r="6" /><path d="M16 50c4 5 28 5 32 0M26 38c4 3 8 3 12 0" /></svg>
  ),
  emotion: (p) => (
    <svg {...base(p)}><path d="M4 36c8-16 14 16 22 0s14 16 22 0 8-6 12-4" /><path d="M20 14c0-6 8-6 8 0m8 0c0-6 8-6 8 0" /></svg>
  ),
  trauma: (p) => (
    <svg {...base(p)}><path d="M34 4 16 34h14l-4 26 22-34H34L38 4Z" /></svg>
  ),
  ocd: (p) => (
    <svg {...base(p)}><path d="M50 22a20 20 0 1 0 4 14" /><path d="M54 8v14H40" /><path d="M24 34l6 6 12-14" /></svg>
  ),
  adhd: (p) => (
    <svg {...base(p)}><circle cx="14" cy="14" r="4" /><circle cx="50" cy="12" r="3" /><circle cx="52" cy="46" r="4" /><circle cx="12" cy="48" r="3" /><path d="M20 20c8 4 4 12 12 12s6 8 14 10M26 12c6 0 10 6 6 10" /></svg>
  ),
};

export function ConcernDoodle({ id, color, className = "w-14 h-14" }: { id: string; color: string; className?: string }) {
  const D = CONCERN[id] ?? Sparkle;
  return <D color={color} className={className} />;
}
