import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Contact | Mental Health Matters",
  description: "Call, message or visit Mental Health Matters in Sector 51, Gurugram.",
};

const ROWS = [
  {
    icon: PhoneCall,
    label: "Call",
    value: SITE_INFO.phoneDisplay,
    href: SITE_INFO.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message our team",
    href: SITE_INFO.whatsappHref,
    external: true,
  },
  {
    icon: MapPin,
    label: "Visit",
    value: SITE_INFO.address,
  },
];

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE_INFO.address)}&output=embed`;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="We are here to help"
        lead="Call or message our team and we will help you find the right support."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <ul className="divide-y divide-[#1C1C18]/10">
              {ROWS.map((row) => {
                const Icon = row.icon;
                const content = (
                  <>
                    <Icon className="w-5 h-5 text-[#4C6455] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <span className="block text-sm text-[#424844]">{row.label}</span>
                      <span className="block text-lg font-medium text-[#1C1C18]">{row.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={row.label}>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-start gap-4 py-5 hover:text-[#4C6455] transition-colors"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-4 py-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-[#424844]">
              Prefer to schedule ahead?{" "}
              <Link href="/book" className="font-semibold text-[#2F6B4F] hover:text-[#1F4A38] underline underline-offset-4">
                Request a booking
              </Link>
              .
            </p>
          </div>

          <div className="overflow-hidden rounded-md bg-[#F3EDDA] min-h-[320px]">
            <iframe
              title="Map showing the Mental Health Matters clinic in Sector 51, Gurugram"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px] lg:min-h-[400px]"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
