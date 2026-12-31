"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRICING } from "@/lib/site-data";
import { Photo } from "@/components/ui/Visuals";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function PricingView() {
  const [who, setWho] = useState<"indian" | "nri">("indian");
  return (
    <div>
      <div role="tablist" aria-label="Client type" className="mx-auto w-fit flex rounded-full bg-[#F3EDDA] p-1">
        {(["indian", "nri"] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={who === k}
            onClick={() => setWho(k)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer ${who === k ? "bg-[#2F6B4F] text-white" : "text-[#424844]"}`}
          >
            {k === "indian" ? "Indian clients" : "NRI clients"}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {PRICING.map((p) => (
          <li key={p.id} className="rounded-3xl bg-white border border-[#1C1C18]/10 p-6 text-center">
            <Photo src={p.photo} position={p.photoPos} alt={p.name} circle label="" className="mx-auto w-32 h-32 ring-4 ring-[#DCEBDD]" />
            <h2 className="mt-4 font-display font-bold text-xl text-[#1C1C18]">{p.name}</h2>
            <p className="text-sm text-[#424844] mt-0.5">{p.role}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#FAF6EA] py-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#2F6B4F]">Individual</dt>
                <dd className="mt-1 font-display font-extrabold text-2xl text-[#1F4A38] tabular-nums">{inr(p[who].individual)}</dd>
              </div>
              <div className="rounded-2xl bg-[#FAF6EA] py-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#2F6B4F]">Couple</dt>
                <dd className="mt-1 font-display font-extrabold text-2xl text-[#1F4A38] tabular-nums">{inr(p[who].couple)}</dd>
              </div>
            </dl>
            <Link href={`/book?therapist=${p.id}`} className="mt-5 inline-flex rounded-full bg-[#2F6B4F] text-white font-semibold px-6 py-2.5 text-sm hover:bg-[#245640]">
              Book with {p.name.split(" ")[0] === "Dr." ? "Dr. Mansi" : p.name.split(" ")[0]}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-xs text-[#424844]">Fees per session, in INR. Assessment fees vary by type; ask us for details.</p>
    </div>
  );
}
