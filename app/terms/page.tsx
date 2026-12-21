import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { TERMS } from "@/lib/site-data";

export const metadata: Metadata = { title: "Terms & Conditions | Mental Health Matters" };

export default function TermsPage() {
  return <PolicyPage doc={TERMS} />;
}
