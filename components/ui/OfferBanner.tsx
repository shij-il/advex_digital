"use client";

import { OFFER_ACTIVE } from "@/lib/packages";

// little falling sparkles (CSS class .offer-flake already lives in globals.css)
const SPARKS = [
  { left: "6%", delay: "0s", size: 10 },
  { left: "18%", delay: "1.8s", size: 8 },
  { left: "31%", delay: "3.4s", size: 12 },
  { left: "47%", delay: "0.9s", size: 9 },
  { left: "63%", delay: "2.6s", size: 11 },
  { left: "78%", delay: "4.2s", size: 8 },
  { left: "91%", delay: "1.3s", size: 10 },
];

export default function OfferBanner() {
  if (!OFFER_ACTIVE) return null;

  return (
    <div className="relative mx-auto mb-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#BDE8FF]/40 bg-gradient-to-r from-[#0B1B3A] via-[#12306B] to-[#0B1B3A] px-6 py-6 text-center shadow-xl shadow-bl/20 sm:max-w-3xl lg:max-w-6xl">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className="offer-flake pointer-events-none absolute top-0 text-[#BDE8FF]"
          style={{ left: s.left, animationDelay: s.delay, fontSize: s.size }}
        >
          ✦
        </span>
      ))}

      <p className="relative text-[11px] font-semibold uppercase tracking-[0.3em] text-[#6EC6FF]">
        ✦ Exclusive Limited-Time Offer ✦
      </p>
      <h3 className="relative mt-2 font-head text-2xl font-bold text-white md:text-3xl">
        Special Offer Prices Are <span className="gtext">Live Now</span>
      </h3>
      <p className="relative mt-1 text-sm text-[#BDE8FF]/80">
        Limited slots. Grab your spotlight at Cravio today.
      </p>
    </div>
  );
}