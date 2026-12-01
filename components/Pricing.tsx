"use client";

import LogoMark from "./LogoMark";
import SectionHeading from "./SectionHeading";
import Countdown from "./Countdown";
import { useReveal } from "@/hooks/useReveal";
import { useOffer } from "@/hooks/useOffer";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatAmount, formatPrice } from "@/lib/site";
import { PRICES } from "@/lib/pricing";
import type { TranslationKey } from "@/lib/translations";

const FEATURES: TranslationKey[] = ["price_f1", "price_f2", "price_f3", "price_f4"];

export default function Pricing() {
  const ref = useReveal<HTMLElement>();
  const { t, lang } = useLanguage();
  const offer = useOffer();

  return (
    <section id="priser" className="section" ref={ref}>
      <div className="container-x">
        <SectionHeading eyebrow={t("price_eyebrow")} title={t("price_h2")} accent={t("price_h2_accent")} intro={t("price_intro")} center />

        <div className="reveal relative mt-16 max-w-[920px] mx-auto grid grid-cols-[1fr_1.15fr] border border-gold/40 bg-black2 max-[760px]:grid-cols-1">
          <span className="absolute top-0 left-0 right-0 h-px bg-gold" aria-hidden="true" />

          <div className="flex flex-col items-center justify-center text-center px-10 py-14 border-r border-[var(--hairline)] max-[760px]:border-r-0 max-[760px]:border-b max-[760px]:py-12">
            <LogoMark size={44} />
            <span className="mt-7 border border-gold/50 px-4 py-[7px] font-sans text-[10px] tracking-[.26em] uppercase text-gold">
              {offer.isChristmas ? t("offer_label") : t("price_badge")}
            </span>
            <p className="font-sans text-[11px] tracking-[.3em] uppercase text-muted mt-7">
              {offer.isChristmas ? t("offer_until") : t("price_from")}
            </p>
            <p className="font-serif text-gold leading-none mt-3 lining-nums">
              <span className="text-[clamp(64px,8vw,88px)]">{formatAmount(offer.price, lang)}</span>
              <span className="text-[28px] ml-2">{t("price_currency")}</span>
            </p>
            {offer.isChristmas && (
              <>
                <Countdown className="mt-8 flex flex-col items-center" />
                <p className="font-sans text-[12px] text-muted mt-6">
                  {t("offer_after").replace("{price}", formatPrice(PRICES.standard, lang))}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col justify-center px-12 py-14 max-[760px]:px-8 max-[760px]:py-10">
            <ul className="flex flex-col gap-5">
              {FEATURES.map((k) => (
                <li key={k} className="flex items-start gap-4 text-[16px] text-cream/85">
                  <span className="mt-[10px] w-[5px] h-[5px] rotate-45 bg-gold flex-shrink-0" aria-hidden="true" />
                  {t(k)}
                </li>
              ))}
            </ul>
            <a href="#book" className="btn-gold mt-10">
              {t("price_cta")}
            </a>
          </div>
        </div>

        <p className="reveal text-center text-[13px] leading-[1.7] text-muted mt-8 max-w-[520px] mx-auto">{t("price_note")}</p>
      </div>
    </section>
  );
}
