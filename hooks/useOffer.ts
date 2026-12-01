"use client";

import { useEffect, useState } from "react";
import { BUILD_TIME, CHRISTMAS_END, offerAt, type Offer } from "@/lib/pricing";

/**
 * Gældende pris i browseren. Første visning bruger tidspunktet, siden blev bygget (samme som serveren),
 * og skifter derefter til brugerens klokkeslæt — så siden skifter pris efter jul uden nyt deploy.
 */
export function useOffer(): Offer {
  const [now, setNow] = useState(BUILD_TIME);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return offerAt(now);
}

/** Tid tilbage af juletilbuddet, opdateret hvert sekund (null før første visning i browseren) */
export function useCountdown(): { d: number; h: number; m: number; s: number } | null {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, CHRISTMAS_END.getTime() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (left === null) return null;
  const sec = Math.floor(left / 1000);
  return { d: Math.floor(sec / 86400), h: Math.floor((sec % 86400) / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60 };
}
