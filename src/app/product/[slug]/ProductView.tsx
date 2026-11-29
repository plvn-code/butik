"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { img, postUrl, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { HELP_SIZE } from "@/lib/order";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconArrow, IconCheck, IconClose, IconDirect, IconHeart, IconInstagram, IconRuler, IconTelegram } from "@/components/Icons";

/** How the size picker behaves: several sizes → choose; one → fixed; none in the posts → the manager helps */
function sizeMode(p: Product): { options: string[]; fixed: string | null; note: string | null } {
  if (p.sizes.length > 1) return { options: [...p.sizes, HELP_SIZE], fixed: null, note: null };
  if (p.sizes.length === 1) return { options: [], fixed: p.sizes[0], note: /–/.test(p.sizes[0]) ? "Вільна посадка: одна модель на розміри " + p.sizes[0] + "." : null };
  if (p.category === "bags") return { options: [], fixed: "Один розмір", note: null };
  return { options: [], fixed: "Підберемо разом", note: "Доступні розміри уточнимо при підтвердженні — напишіть свій звичний розмір у коментарі." };
}

export function ProductView({ product: p, category }: { product: Product; category: string }) {
  const { add, wishlist, toggleWish, ready } = useStore();
  const mode = sizeMode(p);
  const [size, setSize] = useState<string | null>(mode.fixed);
  const [color, setColor] = useState<string | null>(p.colors.length === 1 ? p.colors[0] : null);
  const [warn, setWarn] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const photos = p.photos;
  const wished = ready && wishlist.includes(p.slug);
  const onRequest = p.price === null;

  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", zoom !== null);
    if (zoom === null) return;
    const el = zoomRef.current;
    if (el) el.scrollLeft = zoom * el.clientWidth;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  const onScroll = () => {
    const el = gallery.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const buy = () => {
    if (!size || (p.colors.length > 1 && !color)) {
      setWarn(true);
      document.getElementById("opts")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const sz = size === HELP_SIZE || size === "Підберемо разом" || size === "Один розмір" ? "" : size;
    add({ art: p.art, slug: p.slug, name: p.name, size: sz, color: color ?? "", photo: photos[0], price: p.price });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="pdp">
      <div className="pdp-gallery">
        <div className="pdp-track" ref={gallery} onScroll={onScroll} aria-label={`Фото: ${p.name}`}>
          {photos.map((id, i) => (
            <button key={id} className="pdp-shot" onClick={() => setZoom(i)} aria-label={`Збільшити фото ${i + 1}`}>
              <Image src={img(id)} alt={i === 0 ? p.name : ""} fill priority={i === 0} sizes="(max-width: 960px) 100vw, 30vw" quality={85} className="pdp-img" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="pdp-dots" aria-hidden>
            {photos.map((id, i) => (
              <i key={id} className={i === slide ? "is-on" : ""} />
            ))}
          </div>
        )}
        <span className="pdp-count" aria-hidden>
          {slide + 1} / {photos.length}
        </span>
      </div>

      <div className="pdp-info">
        <div className="pdp-sticky">
          <nav className="crumbs" aria-label="Навігація">
            <Link href="/catalog">Каталог</Link>
            <span>/</span>
            <Link href={`/catalog?c=${p.category}`}>{category}</Link>
          </nav>
          <p className="pdp-tags">
            {p.isNew && <span className="pdp-badge">Новинка</span>}
            <span className="pdp-art">Арт. {p.art}</span>
          </p>
          <h1 className="pdp-name">{p.name}</h1>
          <p className={`pdp-price${onRequest ? " is-ask" : ""}`}>{formatPrice(p.price)}</p>
          {p.lead && <p className="pdp-lead">{p.lead}</p>}

          <div id="opts">
            {p.colors.length > 0 && (
              <div className="pdp-opt">
                <p className="pdp-label">
                  Колір{color && p.colors.length > 1 ? `: ${color}` : ""} {warn && !color && <span className="warn">— оберіть колір</span>}
                </p>
                {p.colors.length === 1 ? (
                  <p className="pdp-fixed">{p.colors[0]}</p>
                ) : (
                  <div className="pdp-sizes" role="radiogroup" aria-label="Колір">
                    {p.colors.map((c) => (
                      <button key={c} role="radio" aria-checked={color === c} className={`size is-word${color === c ? " is-on" : ""}`} onClick={() => setColor(c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="pdp-opt">
              <p className="pdp-label">
                Розмір {warn && !size && <span className="warn">— оберіть розмір</span>}
                <Link href="/info/sizes" className="pdp-guide">
                  <IconRuler /> Таблиця розмірів
                </Link>
              </p>
              {mode.fixed ? (
                <p className="pdp-fixed">{mode.fixed}</p>
              ) : (
                <div className="pdp-sizes" role="radiogroup" aria-label="Розмір">
                  {mode.options.map((s) => (
                    <button key={s} role="radio" aria-checked={size === s} className={`size${size === s ? " is-on" : ""}${s === HELP_SIZE ? " is-help" : ""}`} onClick={() => (setSize(s), setWarn(false))}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {mode.note && <p className="pdp-note">{mode.note}</p>}
            </div>
          </div>

          <div className="pdp-buy" ref={buyRef}>
            <button className={`btn btn-pink btn-block${added ? " is-done" : ""}`} onClick={buy}>
              {added ? (
                <>
                  <IconCheck /> Додано в кошик
                </>
              ) : onRequest ? (
                "Додати в кошик"
              ) : (
                <>
                  Додати в кошик — <span className="nc">{formatPrice(p.price)}</span>
                </>
              )}
            </button>
            <button className={`btn btn-line btn-square${wished ? " is-on" : ""}`} aria-label={wished ? "Прибрати з обраного" : "Додати в обране"} aria-pressed={wished} onClick={() => toggleWish(p.slug)}>
              <IconHeart filled={wished} />
            </button>
          </div>
          <div className="pdp-links">
            <a className="pdp-ask" href={site.directUrl} target="_blank" rel="noopener noreferrer">
              <IconDirect /> Запитати в Direct — надішліть артикул {p.art}, підкажемо заміри
            </a>
            <a className="pdp-ask" href={site.botUrl} target="_blank" rel="noopener noreferrer">
              <IconTelegram /> Де є в наявності — перевірте за артикулом у Telegram-боті
            </a>
          </div>

          <div className="pdp-perks">
            <span>4 магазини: Луцьк · Рівне · Ковель</span>
            <span>Нова пошта по Україні</span>
          </div>

          <div className="acc">
            <details open>
              <summary>Деталі</summary>
              <ul className="acc-list">
                <li>Артикул: {p.art}</li>
                <li>Категорія: {category}</li>
                {p.colors.length > 0 && <li>Кольори: {p.colors.join(", ")}</li>}
                {p.sizes.length > 0 && <li>Розміри: {p.sizes.join(", ")}</li>}
              </ul>
              <a className="acc-link" href={postUrl(p.source)} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> Більше фото в Instagram
              </a>
            </details>
            <details>
              <summary>Як замовити</summary>
              <p>
                Оберіть колір і розмір, додайте в кошик та оформіть замовлення — ми напишемо вам, перевіримо наявність і надішлемо реквізити. Або просто надішліть артикул у Direct.{" "}
                <Link href="/info/how-to-order">Детальніше</Link>
              </p>
            </details>
            <details>
              <summary>Доставка та самовивіз</summary>
              <p>
                Нова пошта — по всій Україні. Або відкладемо річ у магазині BUTIK у Луцьку, Рівному чи Ковелі — приміряйте на місці. <Link href="/info/delivery">Детальніше</Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <div className="buybar-info">
          <span>{p.name}</span>
          <span>
            {formatPrice(p.price)} · {[color, size].filter(Boolean).join(" · ") || "оберіть розмір"}
          </span>
        </div>
        <button className="btn btn-pink" onClick={buy} tabIndex={showBar ? 0 : -1}>
          {added ? <IconCheck /> : "В кошик"}
        </button>
      </div>

      {zoom !== null && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label="Перегляд фото">
          <button className="zoom-x ico" aria-label="Закрити" onClick={() => setZoom(null)}>
            <IconClose />
          </button>
          <div className="zoom-track" ref={zoomRef}>
            {photos.map((id) => (
              <div key={id} className="zoom-item">
                <Image src={img(id)} alt="" fill sizes="100vw" quality={90} className="zoom-img" />
              </div>
            ))}
          </div>
          <p className="zoom-hint">
            Гортайте <IconArrow />
          </p>
        </div>
      )}
    </div>
  );
}
