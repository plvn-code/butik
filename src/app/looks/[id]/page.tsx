import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LookView } from "./LookView";
import { LookCard } from "@/components/LookCard";
import { LOOKS, getLook, getProduct, img } from "@/lib/catalog";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return LOOKS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const l = getLook((await params).id);
  if (!l) return {};
  return {
    title: l.title,
    description: `${l.text ?? "Образ BUTIK"} ${l.items.map((i) => i.name).join(", ")}.`.slice(0, 300),
    openGraph: { title: `${l.title} — BUTIK`, images: [img(l.photos[0])] },
  };
}

export default async function LookPage({ params }: { params: Params }) {
  const l = getLook((await params).id);
  if (!l) notFound();
  // a thumbnail for every piece: its own product photo, else the look cover
  const thumbs = Object.fromEntries(l.items.map((i, k) => [i.art, (i.slug && getProduct(i.slug)?.photos[0]) || l.photos[k % l.photos.length]]));
  const more = LOOKS.filter((x) => x.id !== l.id && !!x.flat === !!l.flat).slice(0, 4);
  return (
    <>
      <LookView look={l} thumbs={thumbs} />
      <section className="sec" aria-labelledby="more-h">
        <div className="wrap sec-head">
          <div>
            <p className="eyebrow">Ще образи</p>
            <h2 id="more-h" className="display">
              Вам також <em>сподобається</em>
            </h2>
          </div>
        </div>
        <div className="looks-grid wrap">
          {more.map((x) => (
            <LookCard key={x.id} look={x} sizes="(max-width: 760px) 50vw, 25vw" />
          ))}
        </div>
      </section>
    </>
  );
}
