"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { pois } from "@/lib/content";
import { useInView, useLite, useWebGL } from "./hooks";

const EstateScene = dynamic(() => import("./three/EstateScene"), { ssr: false });

const chapters = [
  {
    title: "La Storia è Vino",
    text: "Tenute Lu Spada, Brindisi. Quindici ettari di vigna tra il lago del Cillarese e l'Adriatico, sul tracciato della via Appia.",
  },
  {
    title: "Una masseria del Cinquecento",
    text: "Dal 2015 un terreno in semi abbandono è diventato vigneto. L'antica masseria è oggi la sala degustazione, con la terrazza sul lago.",
  },
  {
    title: "Sessant'anni ad alberello",
    text: "Con i terreni è arrivato un ettaro di Negroamaro di oltre sessant'anni, allevato ad alberello. Da quelle viti nasce il Masada.",
  },
  {
    title: "L'oasi del Cillarese",
    text: "Accanto ai filari, uccelli migratori e acquatici nidificano e svernano. Ai loro nomi è dedicata la Linea Lago.",
  },
  {
    title: "Tra la via Appia e il mare",
    text: "La brezza dell'Adriatico disegna il microclima. Il tratto brindisino dell'Appia è Patrimonio UNESCO dal 2024.",
  },
  {
    title: "Esplora la tenuta",
    text: "Tocca i punti sulla mappa per scoprire i luoghi, oppure prosegui per conoscere i vini.",
  },
];

export default function Journey() {
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [poi, setPoi] = useState<string | null>(null);
  const inView = useInView(wrap, "0px");
  const lite = useLite();
  const webgl = useWebGL();

  useEffect(() => {
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / total, 0), 1);
      progress.current = p;
      setChapter(Math.min(chapters.length - 1, Math.round(p * (chapters.length - 1))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setPoi(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const current = pois.find((p) => p.id === poi);
  const last = chapter === chapters.length - 1;

  return (
    <section ref={wrap} id="tenuta" aria-label="La tenuta in 3D" className="relative h-[600svh] bg-cillarese-deep">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#c9c3ae] via-[#d9b98c] to-[#6f7a3f]">
          {webgl === false ? (
            <div className="h-full w-full bg-gradient-to-b from-[#e9c79a] via-[#8a8a5a] to-cillarese" />
          ) : (
            <EstateScene progress={progress} active={inView} lite={lite} onPoi={setPoi} showPois={last} />
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cillarese-deep/60 to-transparent" />
        {/* Velatura per la leggibilità del testo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-cillarese-deep/85 via-cillarese-deep/35 to-transparent" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-12 md:pb-20">
          {chapters.map((c, i) => (
            <div
              key={c.title}
              aria-hidden={i !== chapter}
              className={`absolute bottom-14 left-6 right-6 max-w-2xl transition-all duration-700 sm:left-12 md:bottom-20 ${
                i === chapter ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {i === 0 ? (
                <h1 className="display text-[clamp(3.2rem,11vw,8.5rem)] text-calce">{c.title}</h1>
              ) : (
                <h2 className="display text-[clamp(2.4rem,7vw,5.2rem)] text-calce">{c.title}</h2>
              )}
              <p className="measure mt-4 text-lg text-pietra md:text-xl">{c.text}</p>
            </div>
          ))}
        </div>

        {/* Avanzamento del percorso */}
        <ol className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex" aria-label="Capitoli">
          {chapters.map((c, i) => (
            <li key={c.title}>
              <button
                aria-label={c.title}
                aria-current={i === chapter}
                onClick={() => {
                  const el = wrap.current!;
                  const total = el.offsetHeight - window.innerHeight;
                  window.scrollTo({ top: el.offsetTop + (total * i) / (chapters.length - 1) });
                }}
                className={`block h-2.5 w-2.5 rounded-full border border-oro-chiaro transition ${i === chapter ? "bg-oro-chiaro" : "bg-transparent"}`}
              />
            </li>
          ))}
        </ol>

        {chapter === 0 && (
          <p className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-sm md:block text-pietra/80 motion-safe:animate-pulse">Scorri per attraversare la tenuta</p>
        )}

        {current && (
          <div role="dialog" aria-modal="false" aria-labelledby="poi-title" className="absolute left-4 right-4 top-24 max-w-sm rounded-sm bg-calce p-6 shadow-2xl sm:left-auto sm:right-14">
            <h3 id="poi-title" className="display text-3xl text-cillarese">{current.title}</h3>
            <p className="mt-3 text-inchiostro/85">{current.text}</p>
            <button onClick={() => setPoi(null)} className="mt-5 text-sm font-medium text-cillarese underline decoration-oro underline-offset-4">
              Chiudi
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
