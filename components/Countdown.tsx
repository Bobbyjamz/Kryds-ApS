"use client";

import { useCountdown } from "@/hooks/useOffer";
import { useLanguage } from "@/contexts/LanguageContext";

/** Nedtælling til juletilbuddet slutter: dage · timer · min · sek */
export default function Countdown({ className = "" }: { className?: string }) {
  const left = useCountdown();
  const { t } = useLanguage();
  const parts: [number | undefined, string][] = [
    [left?.d, t("cd_days")],
    [left?.h, t("cd_hours")],
    [left?.m, t("cd_min")],
    [left?.s, t("cd_sec")],
  ];

  return (
    <div className={className}>
      <p className="font-sans text-[11px] tracking-[.26em] uppercase text-cream/60">{t("offer_ends")}</p>
      <div className="flex gap-2 mt-3" role="timer" aria-live="off">
        {parts.map(([v, label]) => (
          <div key={label} className="min-w-[60px] border border-gold/35 bg-black2/70 px-2 py-2 text-center">
            <span className="block font-serif text-[28px] leading-none text-gold lining-nums tabular-nums">
              {v === undefined ? "–" : String(v).padStart(2, "0")}
            </span>
            <span className="block font-sans text-[9px] tracking-[.22em] uppercase text-cream/55 mt-1">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
