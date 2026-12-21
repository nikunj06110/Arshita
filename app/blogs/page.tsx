import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { DOODLE_COLORS } from "@/lib/site-data";
import { IconBubble } from "@/components/ui/Doodles";
import { PageHeader, PageShell } from "@/components/pages/PageShell";

export const metadata: Metadata = { title: "Blogs | Mental Health Matters" };

export default function BlogsPage() {
  const href = SITE_INFO.blogHref;
  return (
    <PageShell>
      <PageHeader eyebrow="Blogs" title="Reading for your wellbeing" />
      <section className="mx-auto max-w-xl px-4 py-14 text-center">
        <IconBubble icon="book" color={DOODLE_COLORS.sky} size="w-16 h-16" iconClass="w-8 h-8" />
        {href ? (
          <>
            <p className="mt-4 text-[#424844]">Our latest articles live on our blog.</p>
            <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2F6B4F] text-white font-semibold px-6 py-3 text-sm hover:bg-[#245640]">
              <BookOpen className="w-4 h-4" aria-hidden="true" /> Read the blog <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </>
        ) : (
          <p className="mt-4 text-[#424844]">New articles are on the way. Check back soon.</p>
        )}
      </section>
    </PageShell>
  );
}
