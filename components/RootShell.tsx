import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "@/app/globals.css";
import { dict, type Lang } from "@/lib/i18n";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

const url = "https://tenuteluspada.it";

const meta = {
  it: {
    title: "Tenute Lu Spada — Vini di Brindisi tra il lago del Cillarese e l'Adriatico",
    description: "Cantina di Brindisi dal 2015: 15 ettari sul tracciato della via Appia, Negroamaro ad alberello, Susumaniello e Malvasia Nera. Vini biologici, degustazioni ed esperienze in vigna.",
    og: "La Storia è Vino. Vigne tra il lago del Cillarese e l'Adriatico, sulla via Appia.",
    locale: "it_IT",
  },
  en: {
    title: "Tenute Lu Spada — Brindisi wines between Lake Cillarese and the Adriatic",
    description: "A Brindisi winery since 2015: 15 hectares on the Appian Way, bush-trained Negroamaro, Susumaniello and Malvasia Nera. Organic wines, tastings and vineyard experiences in Puglia.",
    og: "History is Wine. Vineyards between Lake Cillarese and the Adriatic, on the Appian Way.",
    locale: "en_GB",
  },
};

export function buildMetadata(lang: Lang): Metadata {
  const m = meta[lang];
  return {
    metadataBase: new URL(url),
    title: m.title,
    description: m.description,
    alternates: { canonical: lang === "en" ? "/en" : "/", languages: { it: "/", en: "/en" } },
    openGraph: {
      title: "Tenute Lu Spada", description: m.og, url: lang === "en" ? `${url}/en` : url, siteName: "Tenute Lu Spada", locale: m.locale, type: "website",
      images: [{ url: "/img/masada.jpg", width: 768, height: 1154, alt: "Masada, Negroamaro Brindisi DOC" }],
    },
    icons: { icon: "/icon.svg" },
    // Proposta in locale: non indicizzare finché il cliente non approva la pubblicazione.
    robots: { index: false, follow: false },
  };
}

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

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${cormorant.variable} ${instrument.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-calce focus:px-4 focus:py-2">
          {dict(lang).skip}
        </a>
        {children}
      </body>
    </html>
  );
}
