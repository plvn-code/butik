/** Shop facts — from the Instagram profile @butikshopstyle (bio, captions) and the Telegram channel @butikshoplutsk2020. */
export const site = {
  name: "BUTIK",
  full: "BUTIK SHOP STYLE",
  tagline: "Твій ідеальний гардероб",
  instagram: "butikshopstyle",
  instagramUrl: "https://www.instagram.com/butikshopstyle/",
  /** opens a Direct chat with the shop (the shop takes online orders in Direct) */
  directUrl: "https://ig.me/m/butikshopstyle",
  /** the shop's Telegram bot: promotions, bonuses, «find an item by article — shows which shop has it» */
  botUrl: "https://t.me/butikshopstyle_bot",
  bot: "butikshopstyle_bot",
  channelUrl: "https://t.me/butikshoplutsk2020",
  channel: "butikshoplutsk2020",
  followers: "14,7K",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3042",
};

export interface Store {
  id: string;
  city: string;
  mall: string;
  address: string;
  note?: string;
  map: string;
}

const gmaps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Their four shops (caption «Чекаємо вас у магазинах BUTIK», 21.09 and 24–28.11.2026). Hours are not published. */
export const STORES: Store[] = [
  { id: "lutsk-tsum", city: "Луцьк", mall: "ТЦ «ЦУМ»", address: "просп. Волі, 1", map: gmaps("ЦУМ, проспект Волі 1, Луцьк") },
  { id: "lutsk-pivnichnyi", city: "Луцьк", mall: "Північний ринок", address: "вул. Захисників України, 49", note: "бутік №16", map: gmaps("Північний ринок, вулиця Захисників України 49, Луцьк") },
  { id: "rivne", city: "Рівне", mall: "ТРЦ «HAPPY.MALL»", address: "вул. С. Бачинського, 5", map: gmaps("HAPPY MALL, вулиця Сергія Бачинського 5, Рівне") },
  { id: "kovel", city: "Ковель", mall: "ТЦ «Classic»", address: "вул. Грушевського, 2", map: gmaps("ТЦ Classic, вулиця Грушевського 2, Ковель") },
];
