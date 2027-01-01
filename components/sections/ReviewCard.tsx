"use client";

import React, { useEffect, useRef, useState } from "react";

// Uniform-size review card: long reviews are clamped and expand with "Read more".
export function ReviewCard({ quote, author }: { quote: string; author: string }) {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const ref = useRef<HTMLQuoteElement>(null);

  // Show "Read more" only when the clamped text is really cut off.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!open) setLong(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [open, quote]);

  return (
    <li
      className="snap-center shrink-0 w-[85%] sm:w-[60%] md:w-auto rounded-2xl bg-[#FAF6EA] border border-[#1C1C18]/10 p-5 flex flex-col min-h-[15rem]"
      style={{ borderTop: "3px solid #F2B134" }}
    >
      <blockquote ref={ref} className={`text-[0.95rem] text-[#1C1C18] leading-relaxed ${open ? "" : "line-clamp-5"}`}>
        “{quote}”
      </blockquote>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-2 self-start text-sm font-semibold text-[#2F6B4F] hover:underline"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <p className="mt-auto pt-3 text-sm font-semibold text-[#2F6B4F]">
        {author} <span className="font-normal text-[#424844]">· Google review</span>
      </p>
    </li>
  );
}
