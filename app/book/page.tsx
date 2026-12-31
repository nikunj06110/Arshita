import type { Metadata } from "next";
import { BookingExperience } from "@/components/pages/BookingExperience";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Book a Session | Mental Health Matters",
  description:
    "Request a session or a 15-minute discovery call with Dr. Mansi Sharma, in Gurugram or online.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; therapist?: string }>;
}) {
  const { service, therapist } = await searchParams;

  return (
    <PageShell>
      <PageHeader
        eyebrow="RCI-Licensed Practice"
        title="Book your session"
        lead="A gentle, confidential first step toward emotional clarity."
      />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <BookingExperience initialService={service} initialTherapist={therapist} />
      </section>
    </PageShell>
  );
}
