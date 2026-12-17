import Image from "next/image";
import Booking from "@/components/Booking";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Journey from "@/components/Journey";
import Wines from "@/components/Wines";
import { contact, experiences, stats, team } from "@/lib/content";

const h2 = "display text-[clamp(2.6rem,6vw,4.8rem)]";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenuto">
        <Journey />

        {/* Storia e filosofia */}
        <section id="storia" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <div>
              <h2 className={`${h2} text-cillarese`}>Produttori di grandi vini dal 2015</h2>
              <div className="measure mt-8 space-y-5 text-lg leading-relaxed">
                <p>
                  Tenute Lu Spada ha trasformato un terreno in stato di semi abbandono in un vigneto di eccellenza, in un&apos;area da sempre vocata alla viticoltura, sul tracciato della via Appia.
                </p>
                <p>
                  Il 19 luglio 1986 La Stampa raccontò delle anfore brindisine ritrovate a Masada: vi erano incisi il nome di un vino, Philonianum, e quello di un viticoltore, Laenius. Da quella storia nasce la Linea Storia, e il nostro motto: la Storia è Vino.
                </p>
                <p>
                  Coltiviamo vitigni autoctoni di Brindisi e del Salento e vogliamo avvicinare sempre più le nuove generazioni alla filiera produttiva.
                </p>
              </div>
            </div>
            <figure className="self-end border-l border-oro pl-8">
              <blockquote className="display text-4xl italic leading-tight text-cillarese md:text-5xl">
                Il rispetto per la biodiversità è la nostra missione principale.
              </blockquote>
              <figcaption className="mt-4 text-sm text-inchiostro/70">Tenute Lu Spada, Linea Lago</figcaption>
            </figure>
          </div>

          <h3 className="display mt-24 text-4xl text-cillarese">Le persone</h3>
          <ul className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((p) => (
              <li key={p.name} className="border-t border-cillarese/20 pt-5">
                <p className="display text-2xl text-cillarese">{p.name}</p>
                <p className="text-sm text-oro">{p.role}</p>
                <p className="mt-3 text-[0.95rem] text-inchiostro/80">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Territorio */}
        <section id="territorio" className="bg-pietra py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <h2 className={`${h2} max-w-3xl text-cillarese`}>Tra un lago e il mare</h2>
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {[
                ["Il lago del Cillarese", "Le vigne confinano con l'oasi faunistica del lago, dove uccelli migratori e acquatici nidificano e svernano."],
                ["L'Adriatico", "La brezza marina che sale dalla costa crea un microclima favorevole, dove anche il Vermentino trova il suo equilibrio."],
                ["La via Appia", "Le tenute sorgono sul tracciato dell'antica strada. A luglio 2024 il tratto finale, nel territorio di Brindisi, è diventato Patrimonio Mondiale UNESCO."],
              ].map(([t, d]) => (
                <div key={t}>
                  <div className="filo mb-6 w-24" />
                  <h3 className="display text-3xl text-cillarese">{t}</h3>
                  <p className="mt-3 text-inchiostro/80">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vigneti */}
        <section id="vigneti" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <h2 className={`${h2} text-cillarese`}>Quindici ettari, sei varietà</h2>
              <p className="measure mt-6 text-lg">
                Il cuore è un ettaro di Negroamaro di oltre sessant&apos;anni allevato ad alberello, ereditato con l&apos;acquisto dei terreni. Intorno, i filari più giovani: in tutto 67.500 viti messe a dimora.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 self-end">
              {[
                ["Negroamaro", "Masada, Nyroca, Tuffetto"],
                ["Susumaniello", "Philonianum, Fuoco Rosa"],
                ["Malvasia Nera di Brindisi", "Laenius"],
                ["Primitivo", "Moriglione"],
                ["Minutolo", "Avocetta"],
                ["Vermentino", "Grigiombra"],
              ].map(([g, w]) => (
                <div key={g} className="border-t border-cillarese/20 pt-3">
                  <dt className="display text-2xl text-cillarese">{g}</dt>
                  <dd className="text-sm text-inchiostro/70">{w}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Wines />

        {/* Produzione e sostenibilità */}
        <section id="sostenibilita" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <h2 className={`${h2} max-w-3xl text-cillarese`}>Produzione e sostenibilità</h2>
          <p className="measure mt-6 text-lg">
            Dalla fondazione la cantina ha adottato misure per l&apos;ambiente: vini biologici, energia autoprodotta con un impianto fotovoltaico, nuovi alberi in tenuta. La vigna è seguita dall&apos;agronomo Emanuele Demilito, la cantina dall&apos;enologo Giuseppe Pizzolante Leuzzi.
          </p>
          <dl className="mt-16 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.unit}>
                <dt className="sr-only">{s.unit}</dt>
                <dd>
                  <span className="display block text-6xl text-cillarese md:text-7xl">{s.value}</span>
                  <span className="mt-1 block font-medium text-oro">{s.unit}</span>
                  <span className="mt-1 block text-sm text-inchiostro/70">{s.text}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-2xl text-sm text-inchiostro/60">
            Secondo uno studio dell&apos;Università di Firenze, un ettaro con 4.500 viti assorbe oltre 16 tonnellate di CO₂ l&apos;anno. Le 600 tonnellate della tenuta equivalgono a circa 2.700 auto che percorrono 20.000 km.
          </p>
        </section>

        {/* Enoturismo */}
        <section id="esperienze" className="bg-cillarese-deep py-24 text-calce md:py-36">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <h2 className={`${h2} max-w-2xl`}>Esperienze in tenuta</h2>
              <Image src="/img/appia-wine-road.png" alt="Appia Wine Road" width={180} height={90} className="h-16 w-auto opacity-90 invert" />
            </div>
            <p className="measure mt-6 text-lg text-pietra">
              Con il riconoscimento UNESCO della via Appia nasce l&apos;Appia Wine Road: degustazioni, vigna e cucina pugliese nella masseria e tra i filari.
            </p>
            <ul className="mt-14 border-t border-calce/15">
              {experiences.map((x) => (
                <li key={x.name} className="grid gap-3 border-b border-calce/15 py-8 md:grid-cols-[1.1fr_2fr_auto] md:items-baseline md:gap-10">
                  <h3 className="display text-3xl md:text-4xl">{x.name}</h3>
                  <div>
                    <p className="text-pietra">{x.text}</p>
                    <p className="mt-2 text-sm text-pietra/60">{x.duration}. {x.rule}</p>
                  </div>
                  <p className="display text-3xl text-oro-chiaro">
                    {x.price} €<span className="ml-1 font-sans text-sm text-pietra/60">a persona</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="display text-3xl text-oro-chiaro">Adotta un filare</h3>
                <p className="mt-2 text-pietra">Adotta o regala un filare a Brindisi, sul tracciato dell&apos;antica via Appia, con il Lu Spada Wine Club.</p>
              </div>
              <div>
                <h3 className="display text-3xl text-oro-chiaro">Scuole e aziende</h3>
                <p className="mt-2 text-pietra">Sala, Wi-Fi, parcheggio gratuito, tour delle vigne e lezioni su richiesta.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Galleria */}
        <section id="galleria" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <h2 className={`${h2} text-cillarese`}>Galleria</h2>
          <div className="mt-10">
            <Gallery />
          </div>
        </section>

        {/* Contatti e prenotazioni */}
        <section id="contatti" className="bg-pietra py-24 md:py-36">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className={`${h2} text-cillarese`}>Vieni a trovarci</h2>
              <address className="mt-8 space-y-6 not-italic">
                <div>
                  <p className="font-medium text-cillarese">Tenuta</p>
                  <p>{contact.estate}</p>
                  <a className="text-sm underline decoration-oro underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=Tenute+Lu+Spada+Brindisi" target="_blank" rel="noopener noreferrer">
                    Apri in Google Maps
                  </a>
                </div>
                <div>
                  <p className="font-medium text-cillarese">Prenotazioni</p>
                  <p><a href={contact.phoneHref} className="hover:text-oro">{contact.phone}</a></p>
                  <p><a href={`mailto:${contact.email}`} className="hover:text-oro">{contact.email}</a></p>
                </div>
                <div>
                  <p className="font-medium text-cillarese">Orari della cantina</p>
                  {contact.hours.map((h) => <p key={h}>{h}</p>)}
                </div>
              </address>
            </div>
            <div className="rounded-sm bg-calce p-6 md:p-10">
              <h3 className="display text-3xl text-cillarese">Prenota un&apos;esperienza</h3>
              <div className="mt-6">
                <Booking />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-cillarese-deep py-14 text-sm text-pietra/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-start md:justify-between md:px-10">
          <div>
            <Image src="/img/logo-white.png" alt="Tenute Lu Spada" width={150} height={50} className="h-10 w-auto" />
            <p className="mt-4">{contact.company} · {contact.legal}</p>
            <p>P.IVA {contact.vat}</p>
          </div>
          <ul className="flex gap-6">
            <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Instagram</a></li>
            <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Facebook</a></li>
            <li><a href={contact.shop} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Shop</a></li>
          </ul>
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-5 text-xs text-pietra/50 md:px-10">
          Il consumo di alcol è riservato ai maggiorenni. Bevi responsabilmente.
        </p>
      </footer>
    </>
  );
}
