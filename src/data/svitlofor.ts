// All facts come from veon/client.json (company.products_services, geography, contacts, socials, facts W-F00x).
// Nothing here is invented: prices are quoted from the client's homepage price block as they are.

export const phone = {
  display: "073 073-90-09",
  href: "tel:+380730739009",
};
export const email = "svitlofor2020@gmail.com";
export const socials = {
  facebook: "https://www.facebook.com/svitlofor.lviv/",
  instagram: "https://www.instagram.com/svitlofor_lviv/",
};

export type Situation = "none" | "hasB" | "add";

export interface Price { label: string; value: string; }
export interface Course {
  id: string;
  mark: string;          // big letter(s) on the page
  markPrefix?: string;   // small part before the arrow, e.g. "B" in B → C
  title: string;
  who: string;
  terms: Price[];        // theory / practice duration
  prices: Price[];       // visible at once
  extra: Price[];        // «Додаткові заняття»
  fits: Situation[];
  future: string;        // future page of the full site
}

export const courses: Course[] = [
  {
    id: "kurs-a", mark: "A", title: "Категорія A", who: "Мотоцикл",
    terms: [{ label: "Теорія", value: "28 кал. днів" }, { label: "Практика", value: "49 кал. днів" }],
    prices: [{ label: "Теорія", value: "4 000 грн" }, { label: "Практика", value: "5 500 грн" }],
    extra: [{ label: "Водіння (1 год)", value: "500 грн" }],
    fits: ["none"], future: "/kursy/katehoriia-a/",
  },
  {
    id: "kurs-b", mark: "B", title: "Категорія B", who: "Легковий автомобіль",
    terms: [{ label: "Теорія", value: "30 кал. днів" }, { label: "Практика", value: "20 водінь" }],
    prices: [{ label: "Теорія і практика", value: "8 000 грн" }, { label: "Практика", value: "6 000 грн" }],
    extra: [{ label: "Водіння (2 ак. год)", value: "1 000 грн" }],
    fits: ["none"], future: "/kursy/katehoriia-b/",
  },
  {
    id: "kurs-bc", mark: "BC", title: "Категорія BC", who: "Легковий і вантажний автомобіль",
    terms: [{ label: "Теорія", value: "35 кал. днів" }, { label: "Практика", value: "68 кал. днів" }],
    prices: [{ label: "Теорія", value: "4 000 грн" }, { label: "Практика", value: "9 600 грн" }],
    extra: [{ label: "Водіння C (1 год)", value: "550 грн" }, { label: "Водіння C1 (1 год)", value: "1 000 грн" }],
    fits: ["hasB"], future: "/kursy/katehoriia-bc/",
  },
  {
    id: "kurs-b-c", mark: "C", markPrefix: "B", title: "Перепідготовка з B на C / C1C", who: "Для тих, хто має права B: спрощена програма",
    terms: [{ label: "Теорія", value: "11 кал. днів" }, { label: "Практика", value: "34 кал. дні" }],
    prices: [{ label: "Практика C", value: "8 000 грн" }, { label: "Практика C1C", value: "12 000 грн" }],
    extra: [{ label: "Водіння C (1 год)", value: "550 грн" }, { label: "Водіння C1 (1 год)", value: "1 000 грн" }],
    fits: ["hasB"], future: "/kursy/perepidhotovka-b-c/",
  },
  {
    id: "kurs-d", mark: "D", title: "Категорія D", who: "Автобус",
    terms: [{ label: "Теорія", value: "22 кал. дні" }, { label: "Практика", value: "34 кал. дні" }],
    prices: [{ label: "Теорія", value: "4 000 грн" }, { label: "Практика", value: "10 000 грн" }],
    extra: [{ label: "Водіння D (1 год)", value: "1 100 грн" }, { label: "Водіння D1 (1 год)", value: "850 грн" }],
    fits: ["hasB"], future: "/kursy/katehoriia-d/",
  },
  {
    id: "kurs-dop", mark: "+", title: "Допідготовка", who: "З B на A і A1, з C на B, з D на D1",
    terms: [{ label: "Практичний курс", value: "12 кал. днів" }],
    prices: [{ label: "Кожен напрям", value: "6 000 грн" }],
    extra: [{ label: "Водіння A", value: "150 грн/год" }, { label: "Водіння B", value: "450 грн/год" }, { label: "Водіння D1", value: "480 грн/год" }],
    fits: ["add"], future: "/kursy/dopidhotovka/",
  },
];

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Branch { id: string; district: string; street: string; map: string; }
export const branches: Branch[] = [
  { id: "filiia-liubinska", district: "Любінська", street: "вул. Вагонна, 21", map: maps("Львів, вул. Вагонна, 21") },
  { id: "filiia-sykhiv", district: "Сихів", street: "вул. Кос-Анатольського, 22", map: maps("Львів, вул. Кос-Анатольського, 22") },
  { id: "filiia-tsentr", district: "Центр", street: "вул. Леонтовича, 5", map: maps("Львів, вул. Леонтовича, 5") },
  { id: "filiia-vynnyky", district: "Винники", street: "вул. Сухомлинського, 2А", map: maps("Винники, вул. Сухомлинського, 2А") },
];

export const nav = [
  { href: "#kursy", label: "Курси і ціни" },
  { href: "#navchannia", label: "Навчання" },
  { href: "#filii", label: "Філії" },
  { href: "#dokumenty", label: "Документи" },
  { href: "#kontakty", label: "Контакти" },
];

export const futureNote = "Сторінка з'явиться в повній версії сайту";
