/**
 * Priser og tilbudsdatoer — ret dem her, så opdateres hele siden.
 * Se også vault-noten "Priser - Atelier Scandinavia".
 */
export const PRICES = {
  /** Juletilbud, vises med nedtælling til og med CHRISTMAS_END */
  christmas: 1999,
  /** Standardpris efter juletilbuddet */
  standard: 2500,
};

/** Juletilbuddet slutter juleaften kl. 23:59:59 dansk tid */
export const CHRISTMAS_END = new Date("2026-12-24T23:59:59+01:00");

export type Offer = { price: number; isChristmas: boolean };

export function offerAt(time: number): Offer {
  return time <= CHRISTMAS_END.getTime()
    ? { price: PRICES.christmas, isChristmas: true }
    : { price: PRICES.standard, isChristmas: false };
}

/** Tidspunktet siden blev bygget (sat i next.config.mjs); bruges til første visning */
export const BUILD_TIME = Number(process.env.NEXT_PUBLIC_BUILD_TIME) || Date.now();
