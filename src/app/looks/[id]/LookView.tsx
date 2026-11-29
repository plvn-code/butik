"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categoryName, img, type Look } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconCheck, IconDirect, IconPlus } from "@/components/Icons";

const ROLE: Record<string, string> = { Модель: "Модель", Стиліст: "Стиліст", Стилізація: "Стилізація", Макіяж: "Макіяж", Локація: "Локація" };

/** A look: photos on the left, the pieces with prices on the right — add one piece or the whole look. */
export function LookView({ look: l, thumbs }: { look: Look; thumbs: Record<string, string> }) {
  const { add, bag } = useStore();
  const [done, setDone] = useState(false);
  const inBag = (art: string) => bag.some((b) => b.art === art);

  const addOne = (i: Look["items"][number], open = true) =>
    add({ art: i.art, slug: i.slug, name: i.name, size: "", color: "", photo: thumbs[i.art], price: i.price }, open);

  const addAll = () => {
    l.items.forEach((i, k) => !inBag(i.art) && addOne(i, k === l.items.length - 1));
    setDone(true);
    window.setTimeout(() => setDone(false), 2400);
  };

  return (
    <div className={`lk${l.flat ? " is-flat" : ""}`}>
      <div className="lk-gallery">
        {l.photos.map((id, k) => (
          <div key={id} className={`lk-shot${k === 0 ? " is-first" : ""}`}>
            <Image src={img(id)} alt={k === 0 ? l.title : ""} fill priority={k < 2} sizes={k === 0 ? "(max-width: 960px) 100vw, 60vw" : "(max-width: 960px) 50vw, 30vw"} quality={85} />
          </div>
        ))}
      </div>

      <aside className="lk-info">
        <div className="lk-sticky">
          <nav className="crumbs" aria-label="Навігація">
            <Link href="/looks">Образи</Link>
            <span>/</span>
            <span>{l.flat ? "Розкладка" : "Зйомка"}</span>
          </nav>
          <h1 className="lk-title">{l.title}</h1>
          {l.text && <p className="pdp-lead">{l.text}</p>}

          <p className="pdp-label">
            У цьому образі · {l.items.length} {plural(l.items.length, "річ", "речі", "речей")}
          </p>
          <ul className="lk-items">
            {l.items.map((i) => (
              <li key={i.art} className="lk-item">
                <Link href={i.slug ? `/product/${i.slug}` : "#"} className="lk-thumb" aria-disabled={!i.slug} tabIndex={i.slug ? undefined : -1}>
                  <Image src={img(thumbs[i.art])} alt="" fill sizes="80px" />
                </Link>
                <div className="lk-item-body">
                  {i.slug ? (
                    <Link href={`/product/${i.slug}`} className="lk-name">
                      {i.name}
                    </Link>
                  ) : (
                    <span className="lk-name">{i.name}</span>
                  )}
                  <span className="lk-sub">
                    Арт. {i.art}
                    {i.cat ? ` · ${categoryName(i.cat)}` : ""}
                  </span>
                  <span className="lk-price">{formatPrice(i.price)}</span>
                </div>
                <button className={`lk-add${inBag(i.art) ? " is-on" : ""}`} aria-label={`Додати в кошик: ${i.name}`} onClick={() => addOne(i)}>
                  {inBag(i.art) ? <IconCheck /> : <IconPlus />}
                </button>
              </li>
            ))}
          </ul>

          <div className="lk-total">
            <span>Весь образ</span>
            <strong>{formatPrice(l.total)}</strong>
          </div>
          <button className={`btn btn-pink btn-block${done ? " is-done" : ""}`} onClick={addAll}>
            {done ? (
              <>
                <IconCheck /> Образ у кошику
              </>
            ) : (
              "Купити весь образ"
            )}
          </button>
          <p className="pdp-note">Колір і розмір кожної речі уточнимо при підтвердженні — або оберіть їх на сторінці товару.</p>
          <a className="pdp-ask" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> Запитати про образ у Direct
          </a>
          {l.credits.length > 0 && (
            <dl className="lk-credits">
              {l.credits.map(([k, v]) => (
                <div key={k + v}>
                  <dt>{ROLE[k] ?? k}</dt>
                  <dd>
                    <a href={`https://www.instagram.com/${v}/`} target="_blank" rel="noopener noreferrer">
                      @{v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </aside>
    </div>
  );
}
