import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { themeInitScript } from "@/lib/theme";
import { site, siteUrl, formatPrice } from "@/lib/site";
import { BUILD_TIME, offerAt } from "@/lib/pricing";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Kun til logoet (ATELIER)
const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

// Søgemaskinetekst følger prisen på byggetidspunktet — deploy igen efter juletilbuddet (se lib/pricing.ts)
const offer = offerAt(BUILD_TIME);
const priceText = formatPrice(offer.price, "da");
const title = offer.isChristmas
  ? `Juletilbud: jakkesæt i ægte uld til ${priceText} | ${site.name}`
  : `Jakkesæt i København fra ${priceText} | ${site.name}`;
const description = `Jakkesæt i ægte uld fra vores lager, tilpasset af skrædder i København og klar på en uge. ${
  offer.isChristmas ? `Juletilbud ${priceText} til og med 24. december.` : `Fra ${priceText}.`
} Book en gratis prøvning.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  keywords: [
    "jakkesæt København", "tilpasset jakkesæt", "billigt jakkesæt", "jakkesæt tilpasning",
    "bryllupsjakkesæt", "smoking", "skrædder København", "jakkesæt fra lager", "Atelier jakkesæt", "Atelier Scandinavia",
  ],
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
    type: "website",
    locale: "da_DK",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1A1B20",
  colorScheme: "dark light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  description,
  url: siteUrl(),
  ...(site.phone && { telephone: site.phone.replace(/\s/g, "") }),
  ...(site.email && { email: site.email }),
  address: {
    "@type": "PostalAddress",
    addressLocality: "København",
    addressCountry: "DK",
    ...(site.address && { streetAddress: site.address }),
  },
  currenciesAccepted: "DKK",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="da" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <ScrollToTop />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
