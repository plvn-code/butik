"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { img } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconClose, IconMinus, IconPlus } from "./Icons";

export function BagLines({ compact = false }: { compact?: boolean }) {
  const { bag, setQty, remove, closeBag } = useStore();
  return (
    <ul className={`lines${compact ? " is-compact" : ""}`}>
      {bag.map((l) => (
        <li key={l.key} className="line">
          <Link href={l.slug ? `/product/${l.slug}` : "/looks"} className="line-img" onClick={closeBag}>
            <Image src={img(l.photo)} alt={l.name} fill sizes="120px" />
          </Link>
          <div className="line-body">
            <div className="line-top">
              <Link href={l.slug ? `/product/${l.slug}` : "/looks"} className="line-name" onClick={closeBag}>
                {l.name}
              </Link>
              <button className="line-x" aria-label={`Видалити ${l.name}`} onClick={() => remove(l.key)}>
                <IconClose />
              </button>
            </div>
            <p className="line-opt">
              Арт. {l.art}
              {l.color && ` · ${l.color}`}
              {` · ${l.size || "розмір підберемо"}`}
            </p>
            <div className="line-bottom">
              <div className="qty" role="group" aria-label="Кількість">
                <button aria-label="Менше" onClick={() => setQty(l.key, l.qty - 1)}>
                  <IconMinus />
                </button>
                <span aria-live="polite">{l.qty}</span>
                <button aria-label="Більше" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= 9}>
                  <IconPlus />
                </button>
              </div>
              <span className={`line-price${l.price === null ? " is-ask" : ""}`}>{l.price === null ? "Ціна за запитом" : formatPrice(l.price * l.qty)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** «Разом» with a note when some prices are still to be confirmed */
export function BagTotal() {
  const { total, hasAsk, bag } = useStore();
  const priced = bag.some((l) => l.price !== null);
  return (
    <div className="sum-row is-total">
      <span>Разом</span>
      <strong>{priced ? `${formatPrice(total)}${hasAsk ? " + уточнення" : ""}` : "Ціну підтвердить менеджер"}</strong>
    </div>
  );
}

export function BagDrawer() {
  const { bag, bagOpen, closeBag, count } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [bagOpen, closeBag]);

  return (
    <div className={`drawer${bagOpen ? " is-open" : ""}`} aria-hidden={!bagOpen} inert={!bagOpen}>
      <button className="drawer-scrim" aria-label="Закрити кошик" onClick={closeBag} tabIndex={-1} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Кошик">
        <div className="drawer-head">
          <p className="eyebrow">
            Кошик <span>{count > 0 && `· ${count} ${plural(count, "річ", "речі", "речей")}`}</span>
          </p>
          <button className="ico" aria-label="Закрити" onClick={closeBag}>
            <IconClose />
          </button>
        </div>
        {bag.length === 0 ? (
          <div className="drawer-empty">
            <p className="display-s">Кошик порожній</p>
            <p className="muted">Почніть з новинок сезону — шуби, пальта, светри та сумки — або оберіть готовий образ.</p>
            <Link href="/catalog?c=new" className="btn btn-pink" onClick={closeBag}>
              Дивитись новинки
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <BagLines />
            </div>
            <div className="drawer-foot">
              <BagTotal />
              <p className="muted small">Менеджер підтвердить наявність, колір і розмір та надішле реквізити. Доставка Новою поштою по всій Україні або самовивіз із магазину.</p>
              <Link href="/checkout" className="btn btn-pink btn-block" onClick={closeBag}>
                Оформити замовлення
              </Link>
              <Link href="/cart" className="btn btn-line btn-block" onClick={closeBag}>
                Переглянути кошик
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
