"use client";

import { useRef } from "react";
import type { Package } from "@/lib/packages";
import { waLink } from "@/lib/whatsapp";
import CountUp from "@/components/ui/CountUp";

export default function PackageCard({
  pkg,
  offer = false,
}: {
  pkg: Package;
  offer?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const showOffer = offer && pkg.offerPrice !== undefined;
  const offerPrice = pkg.offerPrice ?? pkg.price;
  const saving = pkg.price - offerPrice;

  function tiltAt(clientX: number, clientY: number) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (clientX - r.left) / r.width - 0.5;
    const y = (clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${
      -y * 10
    }deg) translateY(-6px)`;
  }

  function reset() {
    if (cardRef.current) cardRef.current.style.transform = "";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => tiltAt(e.clientX, e.clientY)}
      onMouseLeave={reset}
      className={`glass relative flex h-full w-full flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-2xl hover:shadow-bl/30 hover:border-cy ${
        pkg.popular ? "border-cy" : ""
      }`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-cy px-3 py-1 text-xs font-bold text-black">
          MOST POPULAR
        </span>
      )}

      {pkg.audience && !pkg.popular && (
        <span className="absolute -top-3 left-6 whitespace-nowrap rounded-full bg-[#8B5CF6] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
          {pkg.audience}
        </span>
      )}

      <p className="mt-2 font-head text-xl font-bold">{pkg.name}</p>

      <p className="mb-3 text-sm text-muted">{pkg.duration}</p>

      <p className="mb-4 min-h-[2.5rem] text-sm leading-5 text-muted">
        {pkg.description}
      </p>

      {showOffer ? (
        <div className="mb-4 border-b border-dashed border-[#BDE8FF]/25 pb-4">
          {/* old price, struck through */}
          <s className="relative inline-block text-lg font-medium text-[#7d879e] no-underline">
            ₹{pkg.price.toLocaleString("en-IN")}
            <span
              aria-hidden
              className="absolute -left-1 -right-1 top-1/2 h-[2px] -rotate-[8deg] rounded bg-[#ff5a6e]"
            />
          </s>

          {/* new offer price */}
          <p className="mt-1 bg-gradient-to-b from-white to-[#BDE8FF] bg-clip-text text-3xl font-bold text-transparent">
            <CountUp to={offerPrice} />
          </p>

          <span className="mt-3 inline-flex rounded-lg bg-gradient-to-r from-[#BDE8FF] to-[#6EC6FF] px-3 py-1.5 text-[11px] font-bold tracking-wide text-[#07101e] shadow-[0_6px_18px_rgba(189,232,255,0.28)]">
            SAVE ₹{saving.toLocaleString("en-IN")}
          </span>
        </div>
      ) : (
        <p className="gtext mb-4 text-3xl font-bold">
          <CountUp to={pkg.price} />
        </p>
      )}

      <ul className="mb-6 flex-1 space-y-2 text-sm text-muted">
        {pkg.features.map((f) => (
          <li key={f}>
            ✓ {f}
          </li>
        ))}
      </ul>

      {pkg.note && (
        <p className="mb-4 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3 py-2 text-xs leading-5 text-white/80">
          {pkg.note}
        </p>
      )}

      <a
        href={waLink(pkg, showOffer)}
        target="_blank"
        rel="noreferrer"
        className={`rounded-full py-3 text-center text-sm font-semibold transition-transform hover:scale-[1.02] ${
          showOffer && pkg.popular
            ? "bg-gradient-to-r from-[#BDE8FF] to-[#6EC6FF] text-[#07101e]"
            : "bg-gradient-to-r from-bl to-cy"
        }`}
      >
        Book via WhatsApp
      </a>
    </div>
  );
}