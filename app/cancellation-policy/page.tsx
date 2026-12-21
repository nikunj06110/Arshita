import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { FlowSteps } from "@/components/ui/Visuals";
import { CANCELLATION, DOODLE_COLORS } from "@/lib/site-data";

export const metadata: Metadata = { title: "Cancellation, Rescheduling & Refund Policy | Mental Health Matters" };

export default function CancellationPage() {
  return (
    <PolicyPage
      doc={CANCELLATION}
      glance={
        <div>
          <p className="mb-3 text-sm font-bold text-[#1C1C18]">At a glance</p>
          <FlowSteps
            steps={[
              { title: "48 hours", text: "Ideal notice to cancel or reschedule", icon: "clipboard", color: DOODLE_COLORS.leaf },
              { title: "24 hours", text: "Less than this may be a late cancellation", icon: "scale", color: DOODLE_COLORS.sun },
              { title: "2–4 hours", text: "Emergencies, reviewed case by case", icon: "lightbulb", color: DOODLE_COLORS.sky },
              { title: "No-show", text: "Non-refundable", icon: "target", color: DOODLE_COLORS.coral },
            ]}
          />
        </div>
      }
    />
  );
}
