"use client";

import type { OfferState } from "@/lib/offer";
import { OFFER_END_LABEL } from "@/lib/packages";

// fixed positions so server and browser render the same snow
const FLAKES = [
  { l: 6, t: 14, s: 3, d: 0 },
  { l: 14, t: 62, s: 2, d: 1.2 },
  { l: 23, t: 30, s: 4, d: 2.4 },
  { l: 34, t: 78, s: 2, d: 0.6 },
  { l: 47, t: 18, s: 3, d: 1.8 },
  { l: 58, t: 70, s: 2, d: 3 },
  { l: 69, t: 26, s: 4, d: 0.9 },
  { l: 78, t: 58, s: 2, d: 2.1 },
  { l: 88, t: 20, s: 3, d: 1.5 },
  { l: 94, t: 74, s: 2, d: 2.7 },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function OfferBanner({ offer }: { offer: OfferState }) {
  if (!offer.active) return null;

  const units = [
    { label: "DAYS", value: offer.days },
    { label: "HRS", value: offer.hours },
    { label: "MIN", value: offer.minutes },
    { label: "SEC", value: offer.seconds },
  ];

  return (
    <div
      data-reveal="up"
      className="relative mx-auto mb-12 w-full max-w-md overflow-hidden rounded-3xl border border-[#BDE8FF]/30 bg-gradient-to-br from-[#BDE8FF]/[0.10] via-[#2563FF]/[0.08] to-[#8B5CF6]/[0.10] px-6 py-8 text-center backdrop-blur-xl sm:max-w-3xl lg:max-w-6xl lg:px-10"
    >
      {/* soft light + falling snow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(500px 220px at 15% 0%, rgba(189,232,255,.18), transparent 70%), radial-gradient(500px 220px at 90% 100%, rgba(139,92,246,.18), transparent 70%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {FLAKES.map((f, i) => (
          <i
            key={i}
            className="offer-flake absolute rounded-full bg-white"
            style={{
              left: `${f.l}%`,
              top: `${f.t}%`,
              width: f.s,
              height: f.s,
              animationDelay: `${f.d}s`,
            }}
          />
        ))}
      </div>

      <div className="relative">
        <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#BDE8FF] sm:text-xs">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="#BDE8FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M12 2v20M4 7l16 10M20 7L4 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" />
          </svg>
          Christmas &amp; New Year Offer
        </p>

        <h3 className="mt-3 font-head text-3xl font-bold leading-tight text-white md:text-4xl">
          Festive prices on{" "}
          <span className="bg-gradient-to-r from-[#BDE8FF] via-white to-[#6EC6FF] bg-clip-text font-display italic text-transparent">
            every plan.
          </span>
        </h3>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
          Start the new year in the spotlight. Special offer prices on all four
          packages, for a limited time at Cravio.
        </p>

        <div className="mt-6 inline-flex flex-col items-center gap-3 rounded-2xl border border-[#BDE8FF]/35 bg-black/30 px-4 py-3 sm:flex-row sm:gap-5 sm:px-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#BDE8FF] sm:text-sm">
            Offer ends {OFFER_END_LABEL.replace(" 2027", "")}
          </span>
          <div className="flex gap-1.5" aria-label="Time left in the offer">
            {units.map((u) => (
              <div
                key={u.label}
                className="min-w-[48px] rounded-lg border border-white/10 bg-black/50 px-1.5 pb-1 pt-1.5 text-center"
              >
                <strong className="block font-head text-xl font-bold leading-none tabular-nums text-white">
                  {offer.ready ? pad(u.value) : "--"}
                </strong>
                <small className="text-[9px] tracking-[0.14em] text-muted">
                  {u.label}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}