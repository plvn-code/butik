import type { Metadata } from "next";
import Image from "next/image";
import { IconArrow, IconDirect, IconPin, IconTelegram } from "@/components/Icons";
import { edImg } from "@/lib/catalog";
import { STORES, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Магазини",
  description: "Магазини BUTIK: Луцьк — ЦУМ і Північний ринок, Рівне — HAPPY.MALL, Ковель — ТЦ «Classic».",
};

const SHOTS = ["DfCKuDzuDae_0", "DfWsINlObDa_0", "DgSk0pNoDrC_0", "DgFDmGoomdd_0"];

export default function StoresPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Online · offline</p>
        <h1 className="display display-xl">
          Магазини <em>BUTIK</em>
        </h1>
        <p className="info-lead">Приходьте приміряти — або замовляйте онлайн з доставкою Новою поштою. Наявність речі в конкретному магазині покаже наш Telegram-бот за артикулом.</p>
      </header>

      <div className="stores-list">
        {STORES.map((s, i) => (
          <article key={s.id} className="store-row" data-reveal>
            <div className="store-row-media">
              <Image src={edImg(SHOTS[i])} alt="Магазин BUTIK" fill sizes="(max-width: 760px) 100vw, 40vw" priority={i < 2} />
            </div>
            <div className="store-row-copy">
              <span className="value-n">0{i + 1}</span>
              <h2 className="store-row-city">{s.city}</h2>
              <p className="store-row-mall">{s.mall}</p>
              <p className="store-row-addr">
                <IconPin /> {s.address}
                {s.note ? `, ${s.note}` : ""}
              </p>
              <p className="muted small">Години роботи уточнюйте в Direct.</p>
              <a href={s.map} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Маршрут на карті <IconArrow />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="info-ctas stores-ctas">
        <a href={site.botUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
          <IconTelegram /> Перевірити наявність у боті
        </a>
        <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <IconDirect /> Написати в Direct
        </a>
      </div>
    </div>
  );
}
