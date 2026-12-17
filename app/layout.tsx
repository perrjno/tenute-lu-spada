import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

const url = "https://tenuteluspada.it";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Tenute Lu Spada — Vini di Brindisi tra il lago del Cillarese e l'Adriatico",
  description:
    "Cantina di Brindisi dal 2015: 15 ettari sul tracciato della via Appia, Negroamaro ad alberello, Susumaniello e Malvasia Nera. Vini biologici, degustazioni ed esperienze in vigna.",
  keywords: ["Tenute Lu Spada", "vino Brindisi", "Negroamaro", "Susumaniello", "Malvasia Nera di Brindisi", "Salento", "enoturismo Puglia", "via Appia", "lago Cillarese"],
  openGraph: {
    title: "Tenute Lu Spada",
    description: "La Storia è Vino. Vigne tra il lago del Cillarese e l'Adriatico, sulla via Appia.",
    url,
    siteName: "Tenute Lu Spada",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/img/masada.jpg", width: 768, height: 1154, alt: "Bottiglia di Masada, Negroamaro Brindisi DOC" }],
  },
  icons: { icon: "/icon.svg" },
  // Proposta in locale: non indicizzare finché il cliente non approva la pubblicazione.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1e352b", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Winery",
  name: "Tenute Lu Spada",
  url,
  telephone: "+39 393 826 3651",
  email: "info@tenuteluspada.it",
  foundingDate: "2015",
  address: { "@type": "PostalAddress", streetAddress: "Strada Comunale 14 per lo Spada n. 13", postalCode: "72100", addressLocality: "Brindisi", addressCountry: "IT" },
  openingHours: ["Mo-Fr 09:00-12:30", "Mo-Fr 16:30-19:00", "Sa 10:00-12:00"],
  sameAs: ["https://www.instagram.com/tenuteluspada", "https://www.facebook.com/TenuteLuSpada"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${cormorant.variable} ${instrument.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-calce focus:px-4 focus:py-2">
          Vai al contenuto
        </a>
        {children}
      </body>
    </html>
  );
}
