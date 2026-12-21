import React from "react";
import {
  Baby,
  CircleDot,
  ClipboardCheck,
  HeartHandshake,
  Home,
  Sun,
  User,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/lib/content";
import type { IconKey } from "@/lib/site-data";

// Per-service accent colours, from the Stitch prototype's service cards
const SERVICE_ACCENTS: Record<string, string> = {
  "individual-therapy": "var(--color-moss)",
  "child-adolescent": "var(--color-marigold)",
  "trauma-grief": "var(--color-violet)",
  assessments: "var(--color-sky)",
  "couples-family": "var(--color-accent)",
  "group-therapy": "var(--color-teal)",
  "early-intervention": "var(--color-rust)",
  "parent-guidance": "var(--color-sky)",
};

export function accentFor(id: string) {
  return SERVICE_ACCENTS[id] ?? "var(--color-primary)";
}

export function ServiceIcon({
  icon,
  className = "w-5 h-5 shrink-0",
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "user":
      return <User className={className} aria-hidden="true" />;
    case "baby":
      return <Baby className={className} aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "clipboard-check":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "circle-dot":
      return <CircleDot className={className} aria-hidden="true" />;
    case "sun":
      return <Sun className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
  }
}

/** Icon on a softly tinted square in the service's accent colour. */
export function ServiceBadge({
  service,
  size = "w-9 h-9",
}: {
  service: Pick<ServiceItem, "id" | "icon">;
  size?: string;
}) {
  const accent = accentFor(service.id);
  return (
    <span
      className={`inline-flex ${size} shrink-0 items-center justify-center rounded-md`}
      style={{
        color: accent,
        backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
      }}
    >
      <ServiceIcon icon={service.icon} />
    </span>
  );
}

const SERVICE_ICON: Record<string, IconKey> = {
  "individual-therapy": "heart-handshake",
  "child-adolescent": "puzzle",
  "trauma-grief": "shield-check",
  assessments: "clipboard",
  "couples-family": "users",
  "group-therapy": "network",
  "early-intervention": "lightbulb",
  "parent-guidance": "compass",
};
export const serviceIcon = (id: string): IconKey => SERVICE_ICON[id] ?? "heart-handshake";
