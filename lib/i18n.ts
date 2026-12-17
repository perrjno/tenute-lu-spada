import * as it from "./content";
import * as en from "./content-en";

export type Lang = "it" | "en";

export function getContent(lang: Lang) {
  return lang === "en" ? en : it;
}

const IT = {
  home: "/",
  other: { href: "/en", label: "EN", name: "English" },
  skip: "Vai al contenuto",
  logoHome: "Tenute Lu Spada, inizio",
  nav: [["#storia", "Storia"], ["#territorio", "Territorio"], ["#vigneti", "Vigneti"], ["#vini", "Vini"], ["#sostenibilita", "Sostenibilità"], ["#esperienze", "Esperienze"], ["#galleria", "Galleria"]],
  book: "Prenota una visita",
  contactsNav: "Contatti e prenotazioni",
  menuOpen: "Apri il menu",
  menuClose: "Chiudi il menu",
  menu: "Menu",
  mainNav: "Principale",
  // Journey
  journeyLabel: "La tenuta in 3D",
  chaptersLabel: "Capitoli",
  scrollHint: "Scorri per attraversare la tenuta",
  close: "Chiudi",
  chapters: [
    ["La Storia è Vino", "Tenute Lu Spada, Brindisi. Quindici ettari di vigna tra il lago del Cillarese e l'Adriatico, sul tracciato della via Appia."],
    ["Una masseria del Cinquecento", "Dal 2015 un terreno in semi abbandono è diventato vigneto. L'antica masseria è oggi la sala degustazione, con la terrazza sul lago."],
    ["Sessant'anni ad alberello", "Con i terreni è arrivato un ettaro di Negroamaro di oltre sessant'anni, allevato ad alberello. Da quelle viti nasce il Masada."],
    ["L'oasi del Cillarese", "Accanto ai filari, uccelli migratori e acquatici nidificano e svernano. Ai loro nomi è dedicata la Linea Lago."],
    ["Tra la via Appia e il mare", "La brezza dell'Adriatico disegna il microclima. Il tratto brindisino dell'Appia è Patrimonio UNESCO dal 2024."],
    ["Esplora la tenuta", "Tocca i punti sulla mappa per scoprire i luoghi, oppure prosegui per conoscere i vini."],
  ],
  // Storia
  storyTitle: "Produttori di grandi vini dal 2015",
  story: [
    "Tenute Lu Spada ha trasformato un terreno in stato di semi abbandono in un vigneto di eccellenza, in un'area da sempre vocata alla viticoltura, sul tracciato della via Appia.",
    "Il 19 luglio 1986 La Stampa raccontò delle anfore brindisine ritrovate a Masada: vi erano incisi il nome di un vino, Philonianum, e quello di un viticoltore, Laenius. Da quella storia nasce la Linea Storia, e il nostro motto: la Storia è Vino.",
    "Coltiviamo vitigni autoctoni di Brindisi e del Salento e vogliamo avvicinare sempre più le nuove generazioni alla filiera produttiva.",
  ],
  quote: "Il rispetto per la biodiversità è la nostra missione principale.",
  quoteBy: "Tenute Lu Spada, Linea Lago",
  people: "Le persone",
  // Territorio
  territoryTitle: "Tra un lago e il mare",
  territory: [
    ["Il lago del Cillarese", "Le vigne confinano con l'oasi faunistica del lago, dove uccelli migratori e acquatici nidificano e svernano."],
    ["L'Adriatico", "La brezza marina che sale dalla costa crea un microclima favorevole, dove anche il Vermentino trova il suo equilibrio."],
    ["La via Appia", "Le tenute sorgono sul tracciato dell'antica strada. A luglio 2024 il tratto finale, nel territorio di Brindisi, è diventato Patrimonio Mondiale UNESCO."],
  ],
  // Vigneti
  vineyardsTitle: "Quindici ettari, sei varietà",
  vineyardsText: "Il cuore è un ettaro di Negroamaro di oltre sessant'anni allevato ad alberello, ereditato con l'acquisto dei terreni. Intorno, i filari più giovani: in tutto 67.500 viti messe a dimora.",
  grapes: [["Negroamaro", "Masada, Nyroca, Tuffetto"], ["Susumaniello", "Philonianum, Fuoco Rosa"], ["Malvasia Nera di Brindisi", "Laenius"], ["Primitivo", "Moriglione"], ["Minutolo", "Avocetta"], ["Vermentino", "Grigiombra"]],
  // Vini
  winesTitle: "I vini",
  winesIntro: "Nove etichette, soprattutto da varietà native di Brindisi: Negroamaro, Malvasia Nera di Brindisi e Susumaniello. Accanto a loro Primitivo, Minutolo e Vermentino.",
  datasheets: "Scarica le schede tecniche (PDF)",
  photo: "Foto",
  drag: "Trascina per ruotare la bottiglia",
  bottleOf: "Bottiglia di",
  organic: "biologico",
  buy: "Acquista nello shop",
  wineKeys: ["Al calice", "In vigna e in cantina", "A tavola", "Alcol e servizio"],
  // Sostenibilità
  sustTitle: "Produzione e sostenibilità",
  sustText: "Dalla fondazione la cantina ha adottato misure per l'ambiente: vini biologici, energia autoprodotta con un impianto fotovoltaico, nuovi alberi in tenuta. La vigna è seguita dall'agronomo Emanuele Demilito, la cantina dall'enologo Giuseppe Pizzolante Leuzzi.",
  sustNote: "Secondo uno studio dell'Università di Firenze, un ettaro con 4.500 viti assorbe oltre 16 tonnellate di CO₂ l'anno. Le 600 tonnellate della tenuta equivalgono a circa 2.700 auto che percorrono 20.000 km.",
  // Esperienze
  expTitle: "Esperienze in tenuta",
  expIntro: "Con il riconoscimento UNESCO della via Appia nasce l'Appia Wine Road: degustazioni, vigna e cucina pugliese nella masseria e tra i filari.",
  perPerson: "a persona",
  adoptTitle: "Adotta un filare",
  adoptText: "Adotta o regala un filare a Brindisi, sul tracciato dell'antica via Appia, con il Lu Spada Wine Club.",
  schoolsTitle: "Scuole e aziende",
  schoolsText: "Sala, Wi-Fi, parcheggio gratuito, tour delle vigne e lezioni su richiesta.",
  // Galleria
  galleryTitle: "Galleria",
  enlarge: "Ingrandisci",
  appiaLogo: "Logo del progetto Appia Wine Road",
  // Contatti
  visitTitle: "Vieni a trovarci",
  estate: "Tenuta",
  maps: "Apri in Google Maps",
  bookings: "Prenotazioni",
  hours: "Orari della cantina",
  bookTitle: "Prenota un'esperienza",
  form: {
    name: "Nome e cognome", experience: "Esperienza", choose: "Scegli", date: "Data", people: "Persone",
    phone: "Telefono (facoltativo)", notes: "Note", submit: "Prepara l'email di prenotazione",
    help: "Si apre il tuo programma di posta con la richiesta già scritta. La cantina conferma la disponibilità.",
    error: "Compila nome, esperienza, data e numero di persone.",
    subject: "Prenotazione", mailName: "Nome", mailExp: "Esperienza", mailDate: "Data desiderata", mailPeople: "Persone", mailPhone: "Telefono", perPerson: "a persona",
  },
  vat: "P.IVA",
  drink: "Il consumo di alcol è riservato ai maggiorenni. Bevi responsabilmente.",
};

export type Dict = typeof IT;

const EN: Dict = {
  home: "/en",
  other: { href: "/", label: "IT", name: "Italiano" },
  skip: "Skip to content",
  logoHome: "Tenute Lu Spada, home",
  nav: [["#storia", "Story"], ["#territorio", "Territory"], ["#vigneti", "Vineyards"], ["#vini", "Wines"], ["#sostenibilita", "Sustainability"], ["#esperienze", "Experiences"], ["#galleria", "Gallery"]],
  book: "Book a visit",
  contactsNav: "Contact and bookings",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  menu: "Menu",
  mainNav: "Main",
  journeyLabel: "The estate in 3D",
  chaptersLabel: "Chapters",
  scrollHint: "Scroll to travel through the estate",
  close: "Close",
  chapters: [
    ["History is Wine", "Tenute Lu Spada, Brindisi. Fifteen hectares of vines between Lake Cillarese and the Adriatic, on the route of the Appian Way."],
    ["A sixteenth-century masseria", "Since 2015, half-abandoned land has become a vineyard. The old farmhouse is now the tasting room, with a terrace over the lake."],
    ["Sixty years of bush vines", "The land came with a hectare of Negroamaro more than sixty years old, trained as bush vines. Masada is made from those vines."],
    ["The Cillarese oasis", "Beside the rows, migratory and water birds nest and winter. The Lake Line is named after them."],
    ["Between the Appian Way and the sea", "The Adriatic breeze shapes the microclimate. The Brindisi stretch of the Appian Way has been a UNESCO site since 2024."],
    ["Explore the estate", "Tap the points on the map to discover each place, or keep going to meet the wines."],
  ],
  storyTitle: "Makers of fine wine since 2015",
  story: [
    "Tenute Lu Spada turned half-abandoned land into an outstanding vineyard, in an area long devoted to winegrowing, on the route of the Appian Way.",
    "On 19 July 1986 La Stampa reported on Brindisi amphorae found at Masada, inscribed with the name of a wine, Philonianum, and of a winegrower, Laenius. That story inspired the History Line and our motto: History is Wine.",
    "We grow native varieties of Brindisi and Salento, and want to bring younger generations ever closer to how wine is made.",
  ],
  quote: "Respect for biodiversity is our main mission.",
  quoteBy: "Tenute Lu Spada, Lake Line",
  people: "The people",
  territoryTitle: "Between a lake and the sea",
  territory: [
    ["Lake Cillarese", "The vineyards border the lake's wildlife oasis, where migratory and water birds nest and spend the winter."],
    ["The Adriatic", "The sea breeze rising from the coast creates a favourable microclimate, where even Vermentino finds its balance."],
    ["The Appian Way", "The estate lies on the route of the ancient road. In July 2024 its final stretch, around Brindisi, became a UNESCO World Heritage Site."],
  ],
  vineyardsTitle: "Fifteen hectares, six varieties",
  vineyardsText: "At its heart is a hectare of Negroamaro more than sixty years old, trained as bush vines and inherited with the land. Around it, younger rows: 67,500 vines planted in all.",
  grapes: [["Negroamaro", "Masada, Nyroca, Tuffetto"], ["Susumaniello", "Philonianum, Fuoco Rosa"], ["Malvasia Nera di Brindisi", "Laenius"], ["Primitivo", "Moriglione"], ["Minutolo", "Avocetta"], ["Vermentino", "Grigiombra"]],
  winesTitle: "The wines",
  winesIntro: "Nine labels, mostly from varieties native to Brindisi: Negroamaro, Malvasia Nera di Brindisi and Susumaniello. Alongside them, Primitivo, Minutolo and Vermentino.",
  datasheets: "Download the technical sheets (PDF, Italian)",
  photo: "Photo",
  drag: "Drag to turn the bottle",
  bottleOf: "Bottle of",
  organic: "organic",
  buy: "Buy in the shop",
  wineKeys: ["In the glass", "Vineyard and cellar", "At the table", "Alcohol and serving"],
  sustTitle: "Production and sustainability",
  sustText: "From the start the winery has taken steps for the environment: organic wines, its own solar power plant, new trees on the estate. The vineyard is looked after by agronomist Emanuele Demilito and the cellar by winemaker Giuseppe Pizzolante Leuzzi.",
  sustNote: "According to a University of Florence study, a hectare with 4,500 vines absorbs over 16 tonnes of CO₂ a year. The estate's 600 tonnes equal roughly 2,700 cars each driving 20,000 km.",
  expTitle: "Experiences at the estate",
  expIntro: "With UNESCO recognition of the Appian Way came the Appia Wine Road: tastings, vineyard walks and Apulian food in the masseria and among the vines.",
  perPerson: "per person",
  adoptTitle: "Adopt a row",
  adoptText: "Adopt a row of vines in Brindisi, on the route of the ancient Appian Way, or give one as a gift, with the Lu Spada Wine Club.",
  schoolsTitle: "Schools and companies",
  schoolsText: "Meeting room, Wi-Fi, free parking, vineyard tours and lessons on request.",
  galleryTitle: "Gallery",
  enlarge: "Enlarge",
  appiaLogo: "Appia Wine Road project logo",
  visitTitle: "Come and visit",
  estate: "Estate",
  maps: "Open in Google Maps",
  bookings: "Bookings",
  hours: "Winery opening hours",
  bookTitle: "Book an experience",
  form: {
    name: "Full name", experience: "Experience", choose: "Choose", date: "Date", people: "People",
    phone: "Phone (optional)", notes: "Notes", submit: "Prepare the booking email",
    help: "Your email app opens with the request already written. The winery confirms availability.",
    error: "Fill in name, experience, date and number of people.",
    subject: "Booking", mailName: "Name", mailExp: "Experience", mailDate: "Preferred date", mailPeople: "People", mailPhone: "Phone", perPerson: "per person",
  },
  vat: "VAT no.",
  drink: "Alcohol is for adults of legal drinking age only. Please drink responsibly.",
};

export function dict(lang: Lang): Dict {
  return lang === "en" ? EN : IT;
}
