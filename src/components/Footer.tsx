import Link from "next/link";
import { activeCategories } from "@/lib/catalog";
import { STORES, site } from "@/lib/site";
import { IconDirect, IconInstagram, IconTelegram } from "./Icons";
import { Wordmark } from "./Brand";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-cta">
          <div>
            <p className="eyebrow">Онлайн-замовлення</p>
            <p className="ftr-cta-title">Сподобалась річ? Надішліть нам фото або артикул у Direct — перевіримо наявність і підкажемо заміри.</p>
          </div>
          <a className="btn btn-pink" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> Написати в Direct
          </a>
        </div>

        <div className="ftr-grid">
          <div className="ftr-brand">
            <Link href="/" className="ftr-logo" aria-label="На головну">
              <Wordmark />
            </Link>
            <p>
              Жіночий одяг і весь образ в одному магазині.
              <br />
              Онлайн по всій Україні та офлайн у Луцьку, Рівному й Ковелі.
            </p>
          </div>
          <nav className="ftr-col" aria-label="Каталог">
            <p className="eyebrow">Каталог</p>
            <Link href="/catalog?c=new">Новинки</Link>
            <Link href="/looks">Образи</Link>
            {activeCategories().map((c) => (
              <Link key={c.id} href={`/catalog?c=${c.id}`}>
                {c.name}
              </Link>
            ))}
          </nav>
          <nav className="ftr-col" aria-label="Покупцям">
            <p className="eyebrow">Покупцям</p>
            <Link href="/info/how-to-order">Як замовити</Link>
            <Link href="/info/delivery">Доставка та оплата</Link>
            <Link href="/info/sizes">Розміри</Link>
            <Link href="/info/gift">Подарункові сертифікати</Link>
            <Link href="/about">Про BUTIK</Link>
            <Link href="/info/contacts">Контакти</Link>
          </nav>
          <div className="ftr-col">
            <p className="eyebrow">Магазини</p>
            {STORES.map((s) => (
              <a key={s.id} href={s.map} target="_blank" rel="noopener noreferrer" className="ftr-store">
                <b>{s.city}</b> {s.mall}, {s.address}
                {s.note ? `, ${s.note}` : ""}
              </a>
            ))}
            <p className="eyebrow ftr-sub">На звʼязку</p>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> @{site.instagram}
            </a>
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer">
              <IconDirect /> Direct
            </a>
            <a href={site.channelUrl} target="_blank" rel="noopener noreferrer">
              <IconTelegram /> Telegram-канал
            </a>
          </div>
        </div>
      </div>

      <div className="ftr-mast" aria-hidden>
        <span>BUTIK</span>
      </div>

      <div className="wrap ftr-legal">
        <span>© {new Date().getFullYear()} BUTIK SHOP STYLE</span>
        <span>Твій ідеальний гардероб</span>
      </div>
    </footer>
  );
}
