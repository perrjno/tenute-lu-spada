"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  ["#storia", "Storia"],
  ["#territorio", "Territorio"],
  ["#vigneti", "Vigneti"],
  ["#vini", "Vini"],
  ["#sostenibilita", "Sostenibilità"],
  ["#esperienze", "Esperienze"],
  ["#galleria", "Galleria"],
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => {
      const t = document.getElementById("tenuta");
      setSolid(!!t && t.getBoundingClientRect().bottom < 80);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const light = solid || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${light ? "bg-calce/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#tenuta" aria-label="Tenute Lu Spada, inizio" onClick={() => setOpen(false)}>
          <Image src={light ? "/img/logo-black.png" : "/img/logo-white.png"} alt="Tenute Lu Spada" width={150} height={50} className="h-9 w-auto md:h-11" priority />
        </a>
        <nav aria-label="Principale" className="hidden lg:block">
          <ul className={`flex items-center gap-7 text-[0.95rem] ${light ? "text-inchiostro" : "text-calce"}`}>
            {links.map(([h, l]) => (
              <li key={h}>
                <a href={h} className="transition hover:text-oro">{l}</a>
              </li>
            ))}
            <li>
              <a href="#contatti" className="rounded-full bg-oro px-5 py-2.5 font-medium text-cillarese-deep transition hover:bg-oro-chiaro">Prenota una visita</a>
            </li>
          </ul>
        </nav>
        <button
          className={`lg:hidden ${light ? "text-inchiostro" : "text-calce"}`}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? "Chiudi il menu" : "Apri il menu"}</span>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
            {open ? <path d="M6 6l16 16M22 6L6 22" stroke="currentColor" strokeWidth="1.6" /> : <path d="M4 9h20M4 14h20M4 19h20" stroke="currentColor" strokeWidth="1.6" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-pietra bg-calce px-5 pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {[...links, ["#contatti", "Contatti e prenotazioni"]].map(([h, l]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="display block py-2 text-3xl text-cillarese">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
