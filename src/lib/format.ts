/** Prices are in hryvnias, exactly as the shop writes them in the posts. */
export function formatPrice(value: number | null) {
  if (value === null) return "Ціна за запитом";
  return `${new Intl.NumberFormat("uk-UA").format(value).replace(/\s/g, " ")} ₴`;
}

/** 1 річ / 2 речі / 5 речей / 21 річ */
export function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
