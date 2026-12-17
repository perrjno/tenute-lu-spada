"use client";

import { FormEvent, useState } from "react";
import { dict, getContent, type Lang } from "@/lib/i18n";

// Nessun server: il modulo prepara un'email a info@ nel programma di posta del visitatore.
// Così nessun dato personale viene salvato o inviato a terzi.
export default function Booking({ lang }: { lang: Lang }) {
  const f = dict(lang).form;
  const { contact, experiences } = getContent(lang);
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim().slice(0, 500);
    const name = get("nome");
    const people = Number(get("persone"));
    const exp = experiences.find((x) => x.name === get("esperienza"));
    if (!name || !get("data") || !exp || !(people >= 1 && people <= 200)) {
      setError(f.error);
      return;
    }
    setError("");
    const body = [
      `${f.mailName}: ${name}`,
      `${f.mailExp}: ${exp.name} (${exp.price} € ${f.perPerson})`,
      `${f.mailDate}: ${get("data")}`,
      `${f.mailPeople}: ${people}`,
      `${f.mailPhone}: ${get("telefono") || "-"}`,
      "",
      get("note"),
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${f.subject} ${exp.name} - ${get("data")}`)}&body=${encodeURIComponent(body)}`;
  }

  const field = "mt-1 w-full rounded-sm border border-cillarese/25 bg-calce px-3 py-2.5 text-inchiostro focus:border-oro focus:outline-none";
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-2">
        <span className="text-sm">{f.name}</span>
        <input name="nome" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label>
        <span className="text-sm">{f.experience}</span>
        <select name="esperienza" required className={field} defaultValue="">
          <option value="" disabled>{f.choose}</option>
          {experiences.map((x) => (
            <option key={x.name} value={x.name}>{x.name} · {x.price} €</option>
          ))}
        </select>
      </label>
      <label>
        <span className="text-sm">{f.date}</span>
        <input type="date" name="data" min={today} required className={field} />
      </label>
      <label>
        <span className="text-sm">{f.people}</span>
        <input type="number" name="persone" min={1} max={200} defaultValue={2} required className={field} />
      </label>
      <label>
        <span className="text-sm">{f.phone}</span>
        <input type="tel" name="telefono" maxLength={30} autoComplete="tel" className={field} />
      </label>
      <label className="sm:col-span-2">
        <span className="text-sm">{f.notes}</span>
        <textarea name="note" rows={3} maxLength={500} className={field} />
      </label>
      {error && <p role="alert" className="text-sm text-negroamaro sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" className="rounded-full bg-cillarese px-7 py-3.5 font-medium text-calce transition hover:bg-cillarese-deep">
          {f.submit}
        </button>
        <p className="mt-3 text-sm text-inchiostro/65">{f.help}</p>
      </div>
    </form>
  );
}
