// English version of lib/content.ts. Same facts, translated; nothing added.
import * as it from "./content";
import type { Wine } from "./content";

const wineEn: Record<string, { line: string; type: string; grape?: string; note: string }> = {
  masada: { line: "History Line", type: "Red", note: "The winery's emblem, from the hectare of bush-trained Negroamaro more than sixty years old." },
  philonianum: { line: "History Line", type: "Red", note: "Named after the wine inscribed on the Brindisi amphorae found at Masada." },
  laenius: { line: "History Line", type: "Red", note: "Dedicated to Laenius, the Brindisi winegrower named on the same amphorae." },
  moriglione: { line: "Lake Line", type: "Red", note: "A red Primitivo from the line dedicated to the birds of the Cillarese oasis." },
  nyroca: { line: "Lake Line", type: "Red", note: "A red Negroamaro from the Lake Line: respect for biodiversity as a mission." },
  avocetta: { line: "Lake Line", type: "White", note: "A white Minutolo from the Lake Line." },
  tuffetto: { line: "Lake Line", type: "Rosé", note: "A rosé Negroamaro from the Lake Line." },
  grigiombra: { line: "Special Editions", type: "White", note: "A Vermentino facing the Adriatic. Gold Leaf in Guida Bio 2027 and an AIS Vitae 2027 Excellence." },
  fuocorosa: { line: "Special Editions", type: "Rosé", note: "A delicate, fresh rosé Susumaniello, an edition dedicated to art and poetry." },
};

export const wines: Wine[] = it.wines.map((w) => ({ ...w, ...wineEn[w.slug] }));

export const details: typeof it.details = {
  masada: { alcohol: "13.5%", cellar: "Bush-trained, hand-harvested. 10-day maceration; aged 15% in American oak barriques and 85% in steel.", taste: "Bright ruby; ripe fruit, roasted coffee, spice and balsamic notes. Rich, fresh and savoury, with firm tannins.", pairing: "Grilled red meat, hard cheeses, aubergine parmigiana.", serve: "18–20 °C" },
  philonianum: { alcohol: "13%", cellar: "100% Susumaniello, hand-harvested in early October. One year in steel and three months in bottle.", taste: "Dark cherry, plum, violet, black pepper, bay leaf and tobacco. Lively acidity, dynamic palate.", pairing: "Stewed or grilled meat with chicory or turnip tops, braciole in sauce, bombette.", serve: "18–20 °C" },
  laenius: { alcohol: "14%", cellar: "Spur-pruned cordon, harvested in mid-September. One year in steel and three months in bottle.", taste: "Black cherry, plum, blueberry, cinnamon and Mediterranean scrub. Crisp, with silky tannins.", pairing: "Cured meats, pecorino, duck, pork, mushroom risotto.", serve: "18–20 °C" },
  moriglione: { alcohol: "13.5%", cellar: "Bush-trained on clay soil at sea level, hand-harvested in early September. Steel, then bottle.", taste: "Ripe red fruit, liquorice and spice. Elegant, smooth, fresh and long.", pairing: "Pasta with rich sauces, grilled meat, aged cheeses, legume soups." },
  nyroca: { alcohol: "13.5%", cellar: "100% Negroamaro, hand-harvested in late September. Twelve months in steel and three in bottle.", taste: "Violet, raspberry and dried fig. Soft and velvety, with good freshness.", pairing: "Orecchiette with tomato and cacioricotta, grilled meatballs, game, mushrooms.", serve: "18–20 °C" },
  avocetta: { alcohol: "12%", cellar: "Guyot-trained, hand-harvested in early September. Fermented at 16–18 °C, aged in steel.", taste: "White and yellow fruit, mango, pineapple, white flowers, lavender. Soft and juicy, finishing on bergamot and white pepper.", pairing: "Fish, shellfish, oysters, sushi, buffalo mozzarella.", serve: "8–10 °C" },
  tuffetto: { alcohol: "13%", cellar: "Trellised, hand-harvested in mid-September. Temperature-controlled steel.", taste: "Cherry-pink with coral glints; cherry, raspberry, redcurrant. Dry, fresh, almond finish.", pairing: "Right through a meal: peppered mussels, seafood spaghetti, white meat.", serve: "10–12 °C" },
  grigiombra: { alcohol: "13%", cellar: "Guyot-trained, hand-harvested in early September. Aged in steel. Limited edition.", taste: "White peach, loquat, citrus and jasmine. Dry, zesty acidity, savoury finish.", pairing: "Aperitif, raw seafood, tartare, fish pasta.", serve: "8–10 °C" },
  fuocorosa: { alcohol: "12%", cellar: "Trellised, hand-harvested in mid-September. Aged in steel. Limited edition.", taste: "Antique pink; rose petals, cyclamen, citrus and a saline note. Dry, fresh and savoury.", pairing: "Aperitif, fish soups and stews, shellfish, young cheeses.", serve: "10–12 °C" },
};

export const lines = [
  { name: "History Line", text: "Inspired by Masada: in 1986 La Stampa reported on Brindisi amphorae found there, inscribed with the wine Philonianum and the winegrower Laenius. History is Wine." },
  { name: "Lake Line", text: "Dedicated to the Cillarese lake oasis and its migratory and water birds, which nest and winter beside the vineyards." },
  { name: "Special Editions", text: "First made in a limited edition in 2019 in tribute to a friend who is no longer with us, dedicated to art and poetry." },
];

export const team = [
  { name: "Carmine Dipietrangelo", role: "Founder and managing director", text: "With Vittorio Bruno Stamerra and other partners he started the winery to revive the area's ancient winemaking tradition." },
  { name: "Giuseppe Pizzolante Leuzzi", role: "Winemaker", text: "A winemaker from Salento, he leads the winemaking." },
  { name: "Emanuele Demilito", role: "Agronomist", text: "From Mesagne, with a degree in agricultural science from Bologna and master's degrees in sustainable agriculture and olive growing. On the team since 2016." },
  { name: "Giorgia Brandi", role: "Marketing and sales", text: "From Brindisi, a Bologna graduate with a master's in Business Management and Marketing from the University of California. Part of the project since 2019." },
];

export const experiences = [
  { name: "Appia Wine Road", price: 25, duration: "1 h – 1 h 30", text: "Three glasses, Masada included, with taralli, olives and an introduction to the wines.", rule: "No minimum group size." },
  { name: "Wine Lover", price: 40, duration: "2 hours", text: "A vineyard tour and tasting of three wines with a board of cured meats, local cheeses and Apulian starters.", rule: "Book at least 48 hours ahead." },
  { name: "Pic-nic", price: 55, duration: "3 hours", text: "A guided vineyard walk and a private spot on the lawn: one bottle per two people, cured meats, cheese, bread and vegetables.", rule: "Minimum 2 people, book at least 48 hours ahead." },
  { name: "Dinner on the lawn", price: 70, duration: "4 hours", text: "At sunset among the vines: panzerotti, a live cheesemaker cooking show, a traditional first course and one bottle per two people.", rule: "Minimum 20 people, book 5 working days ahead." },
  { name: "Cooking class", price: 90, duration: "5 hours", text: "A welcome glass, then fresh pasta with a traditional sauce, paired with the estate's wines.", rule: "Minimum 10 people, book 2 weeks ahead." },
];

export const stats = [
  { value: "15", unit: "hectares", text: "of vines between Lake Cillarese and the Adriatic" },
  { value: "67,500", unit: "vines", text: "planted" },
  { value: "1,057", unit: "trees", text: "newly planted on the estate" },
  { value: "600", unit: "t of CO₂", text: "absorbed each year, by the estate's own estimate" },
];

export const contact = {
  ...it.contact,
  hours: ["Monday – Friday 9:00–12:30, 16:30–19:00", "Saturday 10:00–12:00", "Sunday closed"],
};

export const pois = [
  { ...it.pois[0], title: "Lake Cillarese", text: "Beside the vineyards, the wildlife oasis where migratory and water birds nest and winter. It gives the Lake Line its name." },
  { ...it.pois[1], title: "Bush-trained Negroamaro", text: "A hectare of Negroamaro more than sixty years old, trained as bush vines and inherited with the land. Masada comes from here." },
  { ...it.pois[2], title: "Sixteenth-century masseria", text: "An old 1500s farmhouse, now the tasting room, with a terrace overlooking the lake." },
  { ...it.pois[3], title: "Via Appia", text: "The vineyards lie on the route of the Appian Way, whose Brindisi stretch became a UNESCO World Heritage Site in July 2024." },
  { ...it.pois[4], title: "Adriatic breeze", text: "Between lake and sea, the sea breeze creates the microclimate where Minutolo and Vermentino also thrive." },
];
