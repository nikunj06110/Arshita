import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/components/pages/PageShell";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "FAQ | Mental Health Matters",
  description:
    "Answers to common questions about booking, online sessions and choosing the right service.",
};

export default function FaqPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered"
        lead="Clear answers to help you feel comfortable before your first visit."
      />
      <FaqSection showHeading={false} />
    </PageShell>
  );
}
