"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { dict, getContent, type Lang } from "@/lib/i18n";

function getItems(lang: Lang) {
  const { wines } = getContent(lang);
  const ph = dict(lang).ph;
  const photos = ["masseria-pergolato", "filari-sera", "bottiglia-lago", "cena-corte-alto", "foglie-vendemmia", "serata-filari", "calice-tavola", "cena-terrazza", "vigna-primavera", "grigiombra-vitae", "masada-bottiglia"];
  return [
  ...photos.map((k) => ({ src: `/img/foto/${k}.jpg`, alt: ph[k], cover: true })),
  ...wines.map((w) => ({ src: w.img, alt: `${w.name}, ${w.grape} ${w.denomination}` })),
  { src: "/img/appia-wine-road.png", alt: dict(lang).appiaLogo },
  ];
}

export default function Gallery({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const items = getItems(lang);
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((i + 1) % items.length);
      if (e.key === "ArrowLeft") setI((i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i, items.length]);

  return (
    <>
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {items.map((it, n) => (
          <li key={it.src} className="w-[62vw] shrink-0 snap-start sm:w-[32vw] lg:w-[22vw]">
            <button onClick={() => setI(n)} className="group relative block w-full overflow-hidden rounded-sm bg-pietra/60">
              <span className="sr-only">{t.enlarge}: {it.alt}</span>
              <Image src={it.src} alt="" width={600} height={800} sizes="(min-width:1024px) 22vw, 62vw" className={`aspect-[3/4] w-full transition ${"cover" in it ? "object-cover" : "object-contain p-4"} duration-500 group-hover:scale-[1.04]`} />
            </button>
          </li>
        ))}
      </ul>
      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label={items[i].alt} className="fixed inset-0 z-50 grid place-items-center bg-cillarese-deep/95 p-6" onClick={() => setI(null)}>
          <Image src={items[i].src} alt={items[i].alt} width={900} height={1200} className="max-h-[80vh] w-auto object-contain" />
          <p className="mt-4 text-pietra">{items[i].alt}</p>
          <button autoFocus onClick={() => setI(null)} className="absolute right-5 top-5 text-calce underline decoration-oro underline-offset-4">{t.close}</button>
        </div>
      )}
    </>
  );
}
