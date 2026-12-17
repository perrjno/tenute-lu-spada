import Image from "next/image";
import Booking from "@/components/Booking";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Journey from "@/components/Journey";
import Wines from "@/components/Wines";
import { dict, getContent, type Lang } from "@/lib/i18n";

const h2 = "display text-[clamp(2.6rem,6vw,4.8rem)]";

function Photo({ k, alt, ratio, sizes, className = "" }: { k: string; alt: string; ratio: string; sizes: string; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-sm bg-pietra ${ratio} ${className}`}>
      <Image src={`/img/foto/${k}.jpg`} alt={alt} fill sizes={sizes} className="object-cover" />
    </figure>
  );
}

export default function HomePage({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const { contact, experiences, stats, team } = getContent(lang);
  return (
    <>
      <Header lang={lang} />
      <main id="contenuto">
        <Journey lang={lang} />

        {/* Storia e filosofia */}
        <section id="storia" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <div>
              <h2 className={`${h2} text-cillarese`}>{t.storyTitle}</h2>
              <div className="measure mt-8 space-y-5 text-lg leading-relaxed">
                {t.story.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <figure className="self-end border-l border-oro pl-8">
              <blockquote className="display text-4xl italic leading-tight text-cillarese md:text-5xl">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm text-inchiostro/70">{t.quoteBy}</figcaption>
            </figure>
          </div>

          <div className="mt-20 grid gap-4 md:grid-cols-[1.6fr_1fr]">
            <Photo k="masseria-pergolato" alt={t.ph["masseria-pergolato"]} ratio="aspect-[3/2]" sizes="(min-width:768px) 60vw, 100vw" />
            <Photo k="masseria-corte" alt={t.ph["masseria-corte"]} ratio="aspect-[3/2] md:aspect-auto" sizes="(min-width:768px) 38vw, 100vw" />
          </div>

          <h3 className="display mt-24 text-4xl text-cillarese">{t.people}</h3>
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
            <h2 className={`${h2} max-w-3xl text-cillarese`}>{t.territoryTitle}</h2>
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {t.territory.map(([title, d]) => (
                <div key={title}>
                  <div className="filo mb-6 w-24" />
                  <h3 className="display text-3xl text-cillarese">{title}</h3>
                  <p className="mt-3 text-inchiostro/80">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-16 grid grid-cols-2 gap-4">
              <Photo k="bottiglia-lago" alt={t.ph["bottiglia-lago"]} ratio="aspect-[4/5]" sizes="50vw" />
              <Photo k="vigna-primavera" alt={t.ph["vigna-primavera"]} ratio="aspect-[4/5]" sizes="50vw" />
            </div>
          </div>
        </section>

        {/* Vigneti */}
        <section id="vigneti" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <h2 className={`${h2} text-cillarese`}>{t.vineyardsTitle}</h2>
              <p className="measure mt-6 text-lg">{t.vineyardsText}</p>
              <Photo k="foglie-vendemmia" alt={t.ph["foglie-vendemmia"]} ratio="aspect-[4/3]" sizes="(min-width:1024px) 45vw, 100vw" className="mt-10" />
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 self-end">
              {t.grapes.map(([g, w]) => (
                <div key={g} className="border-t border-cillarese/20 pt-3">
                  <dt className="display text-2xl text-cillarese">{g}</dt>
                  <dd className="text-sm text-inchiostro/70">{w}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Wines lang={lang} />

        {/* Produzione e sostenibilità */}
        <section id="sostenibilita" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <h2 className={`${h2} max-w-3xl text-cillarese`}>{t.sustTitle}</h2>
          <p className="measure mt-6 text-lg">{t.sustText}</p>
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
          <p className="mt-10 max-w-2xl text-sm text-inchiostro/60">{t.sustNote}</p>
        </section>

        {/* Enoturismo */}
        <section id="esperienze" className="bg-cillarese-deep py-24 text-calce md:py-36">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <h2 className={`${h2} max-w-2xl`}>{t.expTitle}</h2>
              <Image src="/img/appia-wine-road.png" alt="Appia Wine Road" width={180} height={90} className="h-16 w-auto opacity-90 invert" />
            </div>
            <p className="measure mt-6 text-lg text-pietra">{t.expIntro}</p>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
              <Photo k="cena-tra-i-filari" alt={t.ph["cena-tra-i-filari"]} ratio="aspect-[4/5]" sizes="(min-width:768px) 33vw, 50vw" />
              <Photo k="filari-sera" alt={t.ph["filari-sera"]} ratio="aspect-[4/5]" sizes="(min-width:768px) 33vw, 50vw" />
              <Photo k="cena-pergolato" alt={t.ph["cena-pergolato"]} ratio="aspect-[4/5]" sizes="33vw" className="hidden md:block" />
            </div>
            <ul className="mt-14 border-t border-calce/15">
              {experiences.map((x) => (
                <li key={x.name} className="grid gap-3 border-b border-calce/15 py-8 md:grid-cols-[1.1fr_2fr_auto] md:items-baseline md:gap-10">
                  <h3 className="display text-3xl md:text-4xl">{x.name}</h3>
                  <div>
                    <p className="text-pietra">{x.text}</p>
                    <p className="mt-2 text-sm text-pietra/60">{x.duration}. {x.rule}</p>
                  </div>
                  <p className="display text-3xl text-oro-chiaro">
                    {x.price} €<span className="ml-1 font-sans text-sm text-pietra/60">{t.perPerson}</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="display text-3xl text-oro-chiaro">{t.adoptTitle}</h3>
                <p className="mt-2 text-pietra">{t.adoptText}</p>
              </div>
              <div>
                <h3 className="display text-3xl text-oro-chiaro">{t.schoolsTitle}</h3>
                <p className="mt-2 text-pietra">{t.schoolsText}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Galleria */}
        <section id="galleria" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <h2 className={`${h2} text-cillarese`}>{t.galleryTitle}</h2>
          <div className="mt-10">
            <Gallery lang={lang} />
          </div>
        </section>

        {/* Contatti e prenotazioni */}
        <section id="contatti" className="bg-pietra py-24 md:py-36">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className={`${h2} text-cillarese`}>{t.visitTitle}</h2>
              <address className="mt-8 space-y-6 not-italic">
                <div>
                  <p className="font-medium text-cillarese">{t.estate}</p>
                  <p>{contact.estate}</p>
                  <a className="text-sm underline decoration-oro underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=Tenute+Lu+Spada+Brindisi" target="_blank" rel="noopener noreferrer">
                    {t.maps}
                  </a>
                </div>
                <div>
                  <p className="font-medium text-cillarese">{t.bookings}</p>
                  <p><a href={contact.phoneHref} className="hover:text-oro">{contact.phone}</a></p>
                  <p><a href={`mailto:${contact.email}`} className="hover:text-oro">{contact.email}</a></p>
                </div>
                <div>
                  <p className="font-medium text-cillarese">{t.hours}</p>
                  {contact.hours.map((h) => <p key={h}>{h}</p>)}
                </div>
              </address>
            </div>
            <div className="rounded-sm bg-calce p-6 md:p-10">
              <h3 className="display text-3xl text-cillarese">{t.bookTitle}</h3>
              <div className="mt-6">
                <Booking lang={lang} />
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
            <p>{t.vat} {contact.vat}</p>
          </div>
          <ul className="flex gap-6">
            <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Instagram</a></li>
            <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Facebook</a></li>
            <li><a href={contact.shop} target="_blank" rel="noopener noreferrer" className="hover:text-calce">Shop</a></li>
          </ul>
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-5 text-xs text-pietra/50 md:px-10">{t.drink}</p>
      </footer>
    </>
  );
}
