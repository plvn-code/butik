import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "./ProductView";
import { Rail } from "@/components/Rail";
import { LookCard } from "@/components/LookCard";
import { PRODUCTS, categoryName, getProduct, img, looksWith, related, toCard } from "@/lib/catalog";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: [p.lead, `Артикул ${p.art}.`, p.colors.length ? `Кольори: ${p.colors.join(", ")}.` : null].filter(Boolean).join(" ").slice(0, 300),
    openGraph: { title: `${p.name} — BUTIK`, images: [img(p.photos[0])] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const rel = related(p).map(toCard);
  const looks = looksWith(p).slice(0, 4);

  return (
    <>
      <ProductView key={p.slug} product={p} category={categoryName(p.category)} />
      {looks.length > 0 && (
        <section className="sec" aria-labelledby="in-looks-h">
          <div className="wrap sec-head">
            <div>
              <p className="eyebrow">Shop the look</p>
              <h2 id="in-looks-h" className="display">
                В образах <em>BUTIK</em>
              </h2>
            </div>
          </div>
          <div className="looks-grid wrap">
            {looks.map((l) => (
              <LookCard key={l.id} look={l} sizes="(max-width: 760px) 50vw, 25vw" />
            ))}
          </div>
        </section>
      )}
      <section className="sec" aria-labelledby="rel-h">
        <div className="wrap sec-head">
          <div>
            <p className="eyebrow">Доповніть образ</p>
            <h2 id="rel-h" className="display">
              Вам також <em>сподобається</em>
            </h2>
          </div>
        </div>
        <Rail cards={rel} label="Схожі товари" />
      </section>
    </>
  );
}
