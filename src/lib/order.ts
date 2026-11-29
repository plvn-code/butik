import { STORES } from "./site";

/** Delivery: Нова пошта across Ukraine (online orders) or pickup in one of the four BUTIK shops. */
export const DELIVERY: { id: string; label: string; hint: string; place: string; pickup?: boolean }[] = [
  { id: "np-branch", label: "Нова пошта · відділення", hint: "Номер відділення або поштомату", place: "Відділення № 12" },
  { id: "np-courier", label: "Нова пошта · курʼєр", hint: "Адреса: вулиця, будинок, квартира", place: "вул. Лесі Українки, 10, кв. 4" },
  { id: "pickup", label: "Забрати в магазині", hint: "Магазин", place: "", pickup: true },
];

export const PICKUP = STORES.map((s) => ({ id: s.id, label: `${s.city} — ${s.mall}, ${s.address}${s.note ? `, ${s.note}` : ""}` }));

export const CONTACT: { id: string; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
  { id: "phone", label: "Дзвінок" },
];

/** size option when the customer wants the manager to pick it */
export const HELP_SIZE = "Допоможіть підібрати";
