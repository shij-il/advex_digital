"use client";

import { useEffect, useState } from "react";
import { OFFER_END_MS } from "./packages";

export type OfferState = {
  active: boolean; // true while the offer is running
  ready: boolean;  // true once the browser clock has been read
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

// The site is a static export, so the "is the offer still on?" decision must be
// made in the visitor's browser. Before the clock is read we assume the offer is
// on (the page is built during the offer); after the end date it flips off.
export function useOffer(): OfferState {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= OFFER_END_MS) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return { active: true, ready: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const left = OFFER_END_MS - now;
  if (left <= 0) {
    return { active: false, ready: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const s = Math.floor(left / 1000);
  return {
    active: true,
    ready: true,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}