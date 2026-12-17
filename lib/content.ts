// Tutti i contenuti provengono da tenuteluspada.it (home, chi-siamo, i-nostri-vini, esperienze, contatti).

export type Wine = {
  slug: string;
  name: string;
  line: string;
  type: string;
  grape: string;
  denomination: string;
  organic: boolean;
  note: string;
  img: string;
  glass: string; // colore del vetro per la bottiglia 3D
  liquid: string;
  label: string;
  cap: string; // colore della capsula, dalla foto ufficiale
};

export const wines: Wine[] = [
  {
    slug: "masada", name: "Masada", line: "Linea Storia", type: "Rosso", grape: "Negroamaro",
    denomination: "Brindisi DOC", organic: false,
    note: "Il simbolo della cantina, dall'ettaro di Negroamaro ad alberello di oltre sessant'anni.",
    img: "/img/bt/masada.jpg", glass: "#1e1f23", liquid: "#3e0d17", label: "#efe6d2", cap: "#27282d",
  },
  {
    slug: "philonianum", name: "Philonianum", line: "Linea Storia", type: "Rosso", grape: "Susumaniello",
    denomination: "Salento IGT", organic: true,
    note: "Prende il nome dal vino inciso sulle anfore brindisine ritrovate a Masada.",
    img: "/img/bt/philonianum.jpg", glass: "#151517", liquid: "#45101b", label: "#efe6d2", cap: "#161618",
  },
  {
    slug: "laenius", name: "Laenius", line: "Linea Storia", type: "Rosso", grape: "Malvasia Nera di Brindisi",
    denomination: "Salento IGT", organic: false,
    note: "Dedicato a Laenius, il viticoltore brindisino citato sulle stesse anfore.",
    img: "/img/bt/laenius.png", glass: "#202024", liquid: "#3a0c15", label: "#efe6d2", cap: "#1c1c1a",
  },
  {
    slug: "moriglione", name: "Moriglione", line: "Linea Lago", type: "Rosso", grape: "Primitivo",
    denomination: "Salento IGT", organic: true,
    note: "Primitivo rosso della linea dedicata agli uccelli dell'oasi del Cillarese.",
    img: "/img/bt/moriglione.jpg", glass: "#1a1415", liquid: "#4a1220", label: "#f4efe3", cap: "#311a20",
  },
  {
    slug: "nyroca", name: "Nyroca", line: "Linea Lago", type: "Rosso", grape: "Negroamaro",
    denomination: "Salento IGT", organic: true,
    note: "Negroamaro rosso, linea Lago: il rispetto per la biodiversità come missione.",
    img: "/img/bt/nyroca.jpg", glass: "#131315", liquid: "#3e0d17", label: "#f4efe3", cap: "#464d57",
  },
  {
    slug: "avocetta", name: "Avocetta", line: "Linea Lago", type: "Bianco", grape: "Minutolo",
    denomination: "Salento IGT", organic: true,
    note: "Minutolo bianco, linea Lago.",
    img: "/img/bt/avocetta.png", glass: "#493301", liquid: "#e4d48f", label: "#f4efe3", cap: "#19221e",
  },
  {
    slug: "tuffetto", name: "Tuffetto", line: "Linea Lago", type: "Rosato", grape: "Negroamaro",
    denomination: "Salento IGT", organic: true,
    note: "Negroamaro rosato, linea Lago.",
    img: "/img/bt/tuffetto.jpg", glass: "#772319", liquid: "#e79a8a", label: "#f4efe3", cap: "#beb59a",
  },
  {
    slug: "grigiombra", name: "Grigiombra", line: "Edizioni speciali", type: "Bianco", grape: "Vermentino",
    denomination: "Salento IGT", organic: true,
    note: "Un Vermentino affacciato sull'Adriatico. Foglia d'Oro della Guida Bio 2027 ed Eccellenza AIS Vitae 2027.",
    img: "/img/bt/grigiombra.jpg", glass: "#585947", liquid: "#e6d98f", label: "#f7f3ea", cap: "#697384",
  },
  {
    slug: "fuocorosa", name: "Fuoco Rosa", line: "Edizioni speciali", type: "Rosato", grape: "Susumaniello",
    denomination: "Salento IGT", organic: true,
    note: "Un delicato e fresco Susumaniello rosato, edizione dedicata all'arte e alla poesia.",
    img: "/img/bt/fuocorosa.jpg", glass: "#e7cbc9", liquid: "#ea8f86", label: "#f7f3ea", cap: "#ae719a",
  },
];

// Schede prodotto di tenuteluspada.it (alcol, cantina, profilo, abbinamenti, servizio).
export const details: Record<string, { alcohol: string; cellar: string; taste: string; pairing: string; serve?: string }> = {
  masada: { alcohol: "13,5%", cellar: "Alberello, vendemmia a mano. Macerazione di 10 giorni; affinamento 15% in barrique di rovere americano e 85% in acciaio.", taste: "Rubino vivo; frutto maturo, caffè tostato, spezie e note balsamiche. Sorso ricco, fresco e sapido, tannino consistente.", pairing: "Carni rosse alla brace, formaggi a pasta dura, parmigiane.", serve: "18–20 °C" },
  philonianum: { alcohol: "13%", cellar: "Susumaniello in purezza, vendemmia a mano a inizio ottobre. Un anno in acciaio e tre mesi in bottiglia.", taste: "Ciliegia scura, prugna, viola, pepe nero, alloro e tabacco. Acidità importante, sorso dinamico.", pairing: "Carni in umido o alla brace con cicorie o cime di rapa, braciole al sugo, bombette.", serve: "18–20 °C" },
  laenius: { alcohol: "14%", cellar: "Spalliera a cordone speronato, vendemmia nella seconda decade di settembre. Un anno in acciaio e tre mesi in bottiglia.", taste: "Amarena, prugna, mirtillo, cannella e macchia mediterranea. Croccante, tannino setoso.", pairing: "Salumi, pecorino, anatra, maiale, risotti ai funghi.", serve: "18–20 °C" },
  moriglione: { alcohol: "13,5%", cellar: "Alberello su terreno argilloso a livello del mare, vendemmia a mano a inizio settembre. Acciaio, poi bottiglia.", taste: "Frutti rossi maturi, liquirizia e spezie. Elegante, scorrevole, fresco e persistente.", pairing: "Primi con sughi robusti, carni alla brace, formaggi stagionati, zuppe di legumi." },
  nyroca: { alcohol: "13,5%", cellar: "Negroamaro in purezza, vendemmia a mano a fine settembre. Dodici mesi in acciaio e tre in bottiglia.", taste: "Viola, lampone e fico secco. Morbido e vellutato, con buona freschezza.", pairing: "Orecchiette al sugo con cacioricotta, polpette alla brace, selvaggina, funghi.", serve: "18–20 °C" },
  avocetta: { alcohol: "12%", cellar: "Guyot, vendemmia a mano a inizio settembre. Fermentazione a 16–18 °C, affinamento in acciaio.", taste: "Frutta bianca e gialla, mango, ananas, fiori bianchi, lavanda. Morbido e succoso, chiude su bergamotto e pepe bianco.", pairing: "Pesce, crostacei, ostriche, sushi, mozzarella di bufala.", serve: "8–10 °C" },
  tuffetto: { alcohol: "13%", cellar: "Spalliera, vendemmia a mano a metà settembre. Acciaio a temperatura controllata.", taste: "Cerasuolo con riflessi corallo; ciliegia, lampone, ribes. Secco, fresco, finale ammandorlato.", pairing: "A tutto pasto: pepata di cozze, spaghetti ai frutti di mare, carni bianche.", serve: "10–12 °C" },
  grigiombra: { alcohol: "13%", cellar: "Guyot, vendemmia a mano a inizio settembre. Affinamento in acciaio. Edizione limitata.", taste: "Pesca bianca, nespola, agrumi e gelsomino. Secco, acidità guizzante, finale sapido.", pairing: "Aperitivo, crudi di mare, tartare, primi di pesce.", serve: "8–10 °C" },
  fuocorosa: { alcohol: "12%", cellar: "Spalliera, vendemmia a mano a metà settembre. Affinamento in acciaio. Edizione limitata.", taste: "Rosa antico; petali di rosa, ciclamino, agrumi e salmastro. Secco, fresco e sapido.", pairing: "Aperitivo, zuppe e brodetti di pesce, crostacei, formaggi giovani.", serve: "10–12 °C" },
};

export const lines = [
  { name: "Linea Storia", text: "Ispirata a Masada: nel 1986 La Stampa raccontò delle anfore brindisine ritrovate lì, con incisi il vino Philonianum e il viticoltore Laenius. La Storia è Vino." },
  { name: "Linea Lago", text: "Dedicata all'oasi del lago del Cillarese e ai suoi uccelli migratori e acquatici, che nidificano e svernano accanto ai vigneti." },
  { name: "Edizioni speciali", text: "Nate in edizione limitata nel 2019 in omaggio a un amico che non c'è più, dedicate all'arte e alla poesia." },
];

export const team = [
  { name: "Carmine Dipietrangelo", role: "Fondatore e amministratore", text: "Con Vittorio Bruno Stamerra e altri soci ha avviato l'attività per recuperare l'antica tradizione vitivinicola del territorio." },
  { name: "Giuseppe Pizzolante Leuzzi", role: "Enologo", text: "Enologo salentino, guida la conduzione enologica." },
  { name: "Emanuele Demilito", role: "Agronomo", text: "Di Mesagne, laureato a Bologna in Scienze e tecnologie agrarie, master in agricoltura sostenibile e olivicoltura. Nel team dal 2016." },
  { name: "Giorgia Brandi", role: "Marketing e commerciale", text: "Brindisina, laureata a Bologna, master in Business Management e Marketing all'Università della California. Nel progetto dal 2019." },
];

export const experiences = [
  { name: "Appia Wine Road", price: 25, duration: "1 h – 1 h 30", text: "Tre calici, Masada compreso, con taralli e olive e un'introduzione ai vini.", rule: "Nessun minimo di persone." },
  { name: "Wine Lover", price: 40, duration: "2 ore", text: "Tour del vigneto e degustazione di tre vini con tagliere di salumi, formaggi locali e antipasti pugliesi.", rule: "Prenotazione almeno 48 ore prima." },
  { name: "Pic-nic", price: 55, duration: "3 ore", text: "Visita guidata in vigna e area riservata sul prato: una bottiglia ogni due persone, salumi, formaggi, pane e verdure.", rule: "Minimo 2 persone, prenotazione almeno 48 ore prima." },
  { name: "Cena sul prato", price: 70, duration: "4 ore", text: "Al tramonto tra i filari: panzerotti, show cooking con il casaro, un primo tipico e una bottiglia ogni due persone.", rule: "Minimo 20 persone, prenotazione 5 giorni lavorativi prima." },
  { name: "Cooking class", price: 90, duration: "5 ore", text: "Calice di benvenuto e pasta fresca con condimento tradizionale, accompagnata dai vini della tenuta.", rule: "Minimo 10 persone, prenotazione 2 settimane prima." },
];

export const stats = [
  { value: "15", unit: "ettari", text: "vitati tra il lago del Cillarese e l'Adriatico" },
  { value: "67.500", unit: "viti", text: "messe a dimora" },
  { value: "1.057", unit: "alberi", text: "nuovi piantati in tenuta" },
  { value: "600", unit: "t di CO₂", text: "assorbite ogni anno, secondo la stima aziendale" },
];

export const contact = {
  phone: "+39 393 826 3651",
  phoneHref: "tel:+393938263651",
  email: "info@tenuteluspada.it",
  admin: "amministrazione@tenuteluspada.it",
  estate: "Strada Comunale 14 per lo Spada n. 13, 72100 Brindisi",
  legal: "Via Dalmazia 21/A, 72100 Brindisi",
  hours: ["Lunedì – venerdì 9:00–12:30, 16:30–19:00", "Sabato 10:00–12:00", "Domenica chiuso"],
  instagram: "https://www.instagram.com/tenuteluspada",
  facebook: "https://www.facebook.com/TenuteLuSpada",
  shop: "https://tenuteluspada.it/negozio/",
  company: "Soc. Agricola A.R.L. Tenuta Lu Spada",
  vat: "02446250744",
};

// Punti di interesse della scena 3D (coordinate nella scena).
export const pois = [
  { id: "lago", title: "Lago del Cillarese", pos: [-34, 3, -10] as [number, number, number], text: "Accanto ai vigneti, l'oasi faunistica dove uccelli migratori e acquatici nidificano e svernano. Dà il nome alla Linea Lago." },
  { id: "alberello", title: "Negroamaro ad alberello", pos: [14, 3, 14] as [number, number, number], text: "Un ettaro di Negroamaro di oltre sessant'anni coltivato ad alberello, ereditato con i terreni. Da qui nasce il Masada." },
  { id: "masseria", title: "Masseria del Cinquecento", pos: [2, 7, -6] as [number, number, number], text: "Un'antica masseria del '500 diventata sala degustazione, con terrazza vista lago." },
  { id: "appia", title: "Via Appia", pos: [26, 2.5, -4] as [number, number, number], text: "Le vigne sorgono sul tracciato dell'Appia, il cui tratto brindisino è Patrimonio UNESCO dal luglio 2024." },
  { id: "mare", title: "Brezza dell'Adriatico", pos: [10, 3, -70] as [number, number, number], text: "Tra lago e mare, la brezza marina crea il microclima in cui crescono anche Minutolo e Vermentino." },
];
