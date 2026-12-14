// 100,000 made-up tender lots, generated in the browser from a fixed seed.
// Same seed = same rows on every visit, so numbers in the text stay true.

export type Cat = "goods" | "works" | "services";
export type Lot = { id: number; title: string; search: string; region: number; cat: Cat; price: number; due: number };
export type SortKey = "price" | "due";
export type Sort = { key: SortKey; dir: 1 | -1 } | null;

const WHAT: [Cat, string, string][] = [
  ["goods", "office furniture", "офисной мебели"], ["goods", "medical gloves", "медицинских перчаток"],
  ["goods", "laptops", "ноутбуков"], ["goods", "diesel fuel", "дизельного топлива"],
  ["goods", "printing paper", "бумаги для печати"], ["goods", "CCTV cameras", "камер видеонаблюдения"],
  ["works", "school roofs", "кровли школ"], ["works", "road lighting", "уличного освещения"],
  ["works", "water pipes", "водопровода"], ["works", "asphalt on rural roads", "асфальта на сельских дорогах"],
  ["services", "school meals", "школьного питания"], ["services", "server hosting", "хостинга серверов"],
  ["services", "building security", "охраны зданий"], ["services", "audit of accounts", "аудита отчётности"],
];
const VERB: Record<Cat, [string, string][]> = {
  goods: [["Supply of", "Поставка"], ["Purchase of", "Закупка"]],
  works: [["Repair of", "Ремонт"], ["Installation of", "Монтаж"]],
  services: [["Provision of", "Оказание услуг"], ["Contract for", "Договор"]],
};
export const REGIONS: [string, string][] = [
  ["Yerevan", "Ереван"], ["Gyumri", "Гюмри"], ["Vanadzor", "Ванадзор"], ["Kapan", "Капан"], ["Dilijan", "Дилижан"],
  ["Abovyan", "Абовян"], ["Hrazdan", "Раздан"], ["Armavir", "Армавир"], ["Ijevan", "Иджеван"], ["Goris", "Горис"],
];

function rng(seed: number) {
  // mulberry32: tiny, fast, good enough for fake data
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeLots(n: number, ru: boolean): Lot[] {
  const r = rng(179);
  const out: Lot[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const [cat, en, rus] = WHAT[(r() * WHAT.length) | 0];
    const verb = VERB[cat][(r() * 2) | 0][ru ? 1 : 0];
    const region = (r() * REGIONS.length) | 0;
    const title = `${verb} ${ru ? rus : en}`;
    out[i] = {
      id: 100000 + i,
      title,
      search: `${title} ${REGIONS[region][0]} ${REGIONS[region][1]} ${100000 + i}`.toLowerCase(),
      region,
      cat,
      price: Math.round(Math.exp(12 + r() * 7) / 1000) * 1000, // ~160k to ~180M AMD, skewed like real tenders
      due: (r() * 365) | 0, // days after 1 Jan 2027
    };
  }
  return out;
}

// One pass to filter, one sort on the result. Returns indexes, not copies of rows.
export function query(lots: Lot[], q: string, cat: Cat | "all", sort: Sort): number[] {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const idx: number[] = [];
  for (let i = 0; i < lots.length; i++) {
    const l = lots[i];
    if (cat !== "all" && l.cat !== cat) continue;
    if (words.length && !words.every((w) => l.search.includes(w))) continue;
    idx.push(i);
  }
  if (sort) idx.sort((a, b) => (lots[a][sort.key] - lots[b][sort.key]) * sort.dir || a - b);
  return idx;
}
