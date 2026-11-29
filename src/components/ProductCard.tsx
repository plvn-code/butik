"use client";

import Image from "next/image";
import Link from "next/link";
import { colorsWord, img, type Card } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconHeart } from "./Icons";

export function ProductCard({ card, priority = false, sizes = "(max-width: 760px) 50vw, 25vw" }: { card: Card; priority?: boolean; sizes?: string }) {
  const { wishlist, toggleWish, ready } = useStore();
  const href = `/product/${card.slug}`;
  const wished = ready && wishlist.includes(card.slug);

  return (
    <article className="card">
      <Link href={href} className="card-media" aria-label={card.name}>
        <Image src={img(card.photos[0])} alt={card.name} fill sizes={sizes} priority={priority} className="card-img" />
        {card.photos[1] && <Image src={img(card.photos[1])} alt="" fill sizes={sizes} className="card-img card-img-2" aria-hidden />}
        {card.badge && <span className="card-badge is-new">Новинка</span>}
        {card.sizes && (
          <span className="card-sizes" aria-hidden>
            <i>{card.sizes}</i>
          </span>
        )}
      </Link>
      <button className={`card-wish${wished ? " is-on" : ""}`} aria-label={wished ? "Прибрати з обраного" : "Додати в обране"} aria-pressed={wished} onClick={() => toggleWish(card.slug)}>
        <IconHeart filled={wished} />
      </button>
      <div className="card-body">
        <Link href={href} className="card-name">
          {card.name}
        </Link>
        <div className="card-meta">
          <span className={`card-price${card.price === null ? " is-ask" : ""}`}>{formatPrice(card.price)}</span>
          {card.colors > 1 && (
            <span className="card-colors">
              {card.colors} {colorsWord(card.colors)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
