import type { Metadata } from "next";
import Link from "next/link";
import { CatalogTools } from "./CatalogTools";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, activeCategories, categoryName, query, toCard, type Query } from "@/lib/catalog";
import { plural } from "@/lib/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

const SPECIAL: Record<string, string> = { new: "Новинки" };

function titleFor(q: Query) {
  if (q.q) return `Пошук: ${q.q}`;
  if (q.c && SPECIAL[q.c]) return SPECIAL[q.c];
  if (q.c) return categoryName(q.c) || "Каталог";
  return "Каталог";
}

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  return { title: titleFor({ c: one(sp.c), q: one(sp.q) }) };
}

export default async function CatalogPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q: Query = { c: one(sp.c), size: one(sp.size), price: one(sp.price), sort: one(sp.sort), q: one(sp.q)?.slice(0, 60) };
  const list = query(q);
  const chips = [
    { id: "", name: "Усе" },
    { id: "new", name: "Новинки" },
    ...activeCategories().map((c) => ({ id: c.id, name: c.name })),
  ];
  const href = (c: string) => {
    const p = new URLSearchParams();
    if (c) p.set("c", c);
    for (const k of ["size", "price", "sort"] as const) if (q[k]) p.set(k, q[k]!);
    const s = p.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  };

  return (
    <div className="catalog">
      <header className="cat-head wrap">
        <p className="eyebrow">
          BUTIK · {list.length} {plural(list.length, "модель", "моделі", "моделей")}
        </p>
        <h1 className="display display-xl">{titleFor(q)}</h1>
      </header>

      <div className="cat-bar">
        <nav className="chips wrap" aria-label="Категорії">
          {chips.map((c) => {
            const on = (q.c ?? "") === c.id;
            return (
              <Link key={c.id || "all"} href={href(c.id)} className={`chip${on ? " is-on" : ""}`} aria-current={on ? "page" : undefined}>
                {c.name}
                {c.id === "" && <sup>{PRODUCTS.length}</sup>}
              </Link>
            );
          })}
        </nav>
        <CatalogTools q={q} />
      </div>

      <div className="wrap">
        {list.length === 0 ? (
          <div className="empty">
            <p className="display-s">Нічого не знайшли</p>
            <p className="muted">Спробуйте інший запит або скиньте фільтри. Шукаєте конкретну річ — надішліть нам у Direct фото чи артикул, перевіримо наявність.</p>
            <Link href="/catalog" className="btn btn-pink">
              Весь каталог
            </Link>
          </div>
        ) : (
          <div className="grid cat-grid" data-grid>
            {list.map((p, i) => (
              <ProductCard key={p.slug} card={toCard(p)} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
