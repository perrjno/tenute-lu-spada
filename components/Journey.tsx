"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { dict, getContent, type Lang } from "@/lib/i18n";
import { useInView, useLite, useWebGL } from "./hooks";

const EstateScene = dynamic(() => import("./three/EstateScene"), { ssr: false });

// Foto reali (sito ufficiale, senza volti) abbinate ai capitoli: masseria, alberello, lago, Appia di sera.
const CHAPTER_PHOTOS = [null, "masseria-pergolato", "foglie-vendemmia", "bottiglia-lago", "filari-sera", null] as const;

export default function Journey({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const { pois } = getContent(lang);
  const chapters = t.chapters.map(([title, text]) => ({ title, text }));
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [poi, setPoi] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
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

  useEffect(() => {
    const m = (e: PointerEvent) => setTilt({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("pointermove", m, { passive: true });
    return () => window.removeEventListener("pointermove", m);
  }, []);

  const current = pois.find((p) => p.id === poi);
  const last = chapter === chapters.length - 1;

  return (
    <section ref={wrap} id="tenuta" aria-label={t.journeyLabel} className="relative h-[600svh] bg-cillarese-deep">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#c9c3ae] via-[#d9b98c] to-[#6f7a3f]">
          {webgl === false ? (
            <div className="h-full w-full bg-gradient-to-b from-[#e9c79a] via-[#8a8a5a] to-cillarese" />
          ) : (
            <EstateScene progress={progress} active={inView} lite={lite} onPoi={setPoi} showPois={last} pois={pois} />
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cillarese-deep/60 to-transparent" />
        {/* Velatura per la leggibilità del testo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-cillarese-deep/85 via-cillarese-deep/35 to-transparent" />

        {/* Foto reali della tenuta che entrano in 3D a ogni capitolo: dal modello alla realtà */}
        <div
          className="pointer-events-none absolute right-4 top-20 w-[46vw] max-w-[440px] sm:right-16 md:top-24 md:w-[34vw]"
          style={{ perspective: "1400px" }}
          aria-hidden
        >
          {CHAPTER_PHOTOS.map((k, i) =>
            k ? (
              <figure
                key={k}
                className="absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden rounded-sm shadow-2xl ring-1 ring-oro-chiaro/40 transition-all duration-[1100ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
                style={{
                  transformStyle: "preserve-3d",
                  transform:
                    i === chapter
                      ? `rotateY(${tilt.x * -8}deg) rotateX(${tilt.y * 6}deg) translateZ(0)`
                      : i < chapter
                        ? "rotateY(55deg) translateZ(-420px) translateX(-30%)"
                        : "rotateY(-55deg) translateZ(-420px) translateX(30%)",
                  opacity: i === chapter ? 1 : 0,
                }}
              >
                <Image src={`/img/foto/${k}.jpg`} alt="" fill sizes="(min-width:768px) 34vw, 46vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cillarese-deep/80 to-transparent px-3 pb-2 pt-8 text-xs text-pietra md:text-sm">
                  {t.ph[k]}
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>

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
        <ol className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex" aria-label={t.chaptersLabel}>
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
          <p className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-sm md:block text-pietra/80 motion-safe:animate-pulse">{t.scrollHint}</p>
        )}

        {current && (
          <div role="dialog" aria-modal="false" aria-labelledby="poi-title" className="absolute left-4 right-4 top-24 max-w-sm rounded-sm bg-calce p-6 shadow-2xl sm:left-auto sm:right-14">
            <h3 id="poi-title" className="display text-3xl text-cillarese">{current.title}</h3>
            <p className="mt-3 text-inchiostro/85">{current.text}</p>
            <button onClick={() => setPoi(null)} className="mt-5 text-sm font-medium text-cillarese underline decoration-oro underline-offset-4">
              {t.close}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
