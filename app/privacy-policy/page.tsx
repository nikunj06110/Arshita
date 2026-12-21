import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { PRIVACY } from "@/lib/site-data";

export const metadata: Metadata = { title: "Privacy Policy | Mental Health Matters" };

export default function PrivacyPage() {
  return <PolicyPage doc={PRIVACY} />;
}
