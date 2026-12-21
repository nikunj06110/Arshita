import type { Metadata } from "next";
import { PricingView } from "@/components/pages/PricingView";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Pricing | Mental Health Matters",
  description: "Session fees for Indian and NRI clients with Dr. Mansi Sharma and Arshita Sharma.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Pricing" title="Clear, simple fees" />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <PricingView />
      </section>
    </PageShell>
  );
}
