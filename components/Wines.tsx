"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { details, lines, wines } from "@/lib/content";
import { useInView, useWebGL } from "./hooks";

const Bottle = dynamic(() => import("./three/Bottle"), { ssr: false });

export default function Wines() {
  const [slug, setSlug] = useState("masada");
  const [photo, setPhoto] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage);
  const webgl = useWebGL();
  const wine = wines.find((w) => w.slug === slug)!;

  return (
    <section id="vini" className="bg-cillarese py-24 text-calce md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="display text-[clamp(2.6rem,6vw,4.8rem)]">I vini</h2>
        <p className="measure mt-4 text-lg text-pietra">
          Nove etichette, soprattutto da varietà native di Brindisi: Negroamaro, Malvasia Nera di Brindisi e Susumaniello. Accanto a loro Primitivo, Minutolo e Vermentino.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            {lines.map((l) => (
              <div key={l.name} className="mb-10">
                <h3 className="display text-3xl text-oro-chiaro">{l.name}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] text-pietra/80">{l.text}</p>
                <ul className="mt-4 divide-y divide-calce/10 border-y border-calce/10">
                  {wines.filter((w) => w.line === l.name).map((w) => (
                    <li key={w.slug}>
                      <button
                        onClick={() => setSlug(w.slug)}
                        aria-pressed={w.slug === slug}
                        className={`flex w-full items-baseline justify-between gap-4 py-3 text-left transition ${w.slug === slug ? "text-oro-chiaro" : "text-calce hover:text-oro-chiaro"}`}
                      >
                        <span className="display text-2xl">{w.name}</span>
                        <span className="text-sm text-pietra/70">{w.grape} · {w.type.toLowerCase()}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a href="https://tenuteluspada.it/storage/2024/05/Schede-Tecniche.Tenute-Lu-Spada.pdf" target="_blank" rel="noopener noreferrer" className="text-sm text-pietra underline decoration-oro underline-offset-4 hover:text-calce">
              Scarica le schede tecniche (PDF)
            </a>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div ref={stage} className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-gradient-to-b from-cillarese-deep to-[#0f1d16]">
              {photo || webgl === false ? (
                <Image src={wine.img} alt={`Bottiglia di ${wine.name}`} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-contain p-8" />
              ) : (
                inView && <Bottle wine={wine} active={inView} />
              )}
              <div className="absolute right-3 top-3 flex rounded-full bg-cillarese-deep/80 p-1 text-xs">
                <button onClick={() => setPhoto(false)} aria-pressed={!photo} className={`rounded-full px-3 py-1.5 ${!photo ? "bg-oro text-cillarese-deep" : "text-pietra"}`}>3D</button>
                <button onClick={() => setPhoto(true)} aria-pressed={photo} className={`rounded-full px-3 py-1.5 ${photo ? "bg-oro text-cillarese-deep" : "text-pietra"}`}>Foto</button>
              </div>
              {!photo && webgl !== false && <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-pietra/60">Trascina per ruotare la bottiglia</p>}
            </div>
            <div className="mt-6" aria-live="polite">
              <p className="text-sm text-pietra/70">{wine.line} · {wine.denomination}{wine.organic ? " · biologico" : ""}</p>
              <h3 className="display mt-1 text-5xl">{wine.name}</h3>
              <p className="measure mt-3 text-pietra">{wine.note}</p>
              <dl className="mt-6 grid gap-x-8 gap-y-4 text-[0.95rem] sm:grid-cols-2">
                {[
                  ["Al calice", details[wine.slug].taste],
                  ["In vigna e in cantina", details[wine.slug].cellar],
                  ["A tavola", details[wine.slug].pairing],
                  ["Alcol e servizio", [details[wine.slug].alcohol, details[wine.slug].serve].filter(Boolean).join(" · ")],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-calce/10 pt-3">
                    <dt className="text-sm text-oro-chiaro">{k}</dt>
                    <dd className="mt-1 text-pietra/85">{v}</dd>
                  </div>
                ))}
              </dl>
              <a href="https://tenuteluspada.it/negozio/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full border border-oro px-6 py-3 text-sm font-medium text-oro-chiaro transition hover:bg-oro hover:text-cillarese-deep">
                Acquista nello shop
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
