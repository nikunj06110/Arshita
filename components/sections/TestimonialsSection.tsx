import React from "react";
import { Star } from "lucide-react";
import { GOOGLE_RATING, SITE_INFO, TESTIMONIALS } from "@/lib/content";
import { VIDEO_REVIEWS } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/Visuals";

// A selection of Google reviews, all visible at once: two balanced columns on desktop, swipeable cards on phones.
export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-[#E3EEDF] border-t border-[#1C1C18]/10 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="testimonials-heading">
          <SectionHeading eyebrow="Words of trust" title="What our clients say" />
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#1F4A38]">
          <Star className="w-4 h-4 text-[#F2B134] fill-[#F2B134]" aria-hidden="true" />
          {GOOGLE_RATING.score} on Google · {GOOGLE_RATING.count} reviews
        </p>

        <ul className="mt-8 flex md:block md:columns-2 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 gap-4 -mx-4 px-4 md:mx-0 md:px-0">
          {TESTIMONIALS.map((t) => (
            <li
              key={t.id}
              className="snap-center shrink-0 w-[85%] sm:w-[60%] md:w-auto md:mb-4 md:break-inside-avoid rounded-2xl bg-[#FAF6EA] border border-[#1C1C18]/10 p-5 flex flex-col"
              style={{ borderTop: "3px solid #F2B134" }}
            >
              <blockquote className="text-[0.95rem] text-[#1C1C18] leading-relaxed flex-1">“{t.quote}”</blockquote>
              <p className="mt-3 text-sm font-semibold text-[#2F6B4F]">
                {t.author} <span className="font-normal text-[#424844]">· Google review</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-center">
          <a
            href={SITE_INFO.googleReviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-[#2F6B4F]/40 text-[#1F4A38] font-semibold px-6 py-2.5 text-sm hover:bg-[#FAF6EA]"
          >
            <Star className="w-4 h-4 text-[#F2B134] fill-[#F2B134]" aria-hidden="true" />
            Read more reviews on Google
          </a>
        </div>

        {VIDEO_REVIEWS.length > 0 && (
          <div className="mt-8">
            <h3 className="text-center font-display font-bold text-lg text-[#1C1C18]">Video reviews</h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VIDEO_REVIEWS.map((v) => (
                <li key={v.id} className="rounded-2xl overflow-hidden bg-[#DCEBDD]">
                  <video controls playsInline preload="metadata" poster={v.poster} className="w-full aspect-[9/16] object-cover">
                    <source src={v.src} />
                  </video>
                  {v.caption && <p className="p-3 text-sm text-[#424844]">{v.caption}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
