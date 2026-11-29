import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Brand";
import { IconArrow, IconDirect } from "@/components/Icons";
import { LOOKS, edImg } from "@/lib/catalog";
import { STORES, site } from "@/lib/site";

export const metadata: Metadata = { title: "Про BUTIK", description: "BUTIK — жіночий одяг і весь образ в одному магазині. Луцьк, Рівне, Ковель та онлайн по всій Україні." };

const MOSAIC = ["DeWrnyAjh2U_1", "DfJsG8Pjvi1_0", "De1Zt2zjrId_2", "DeU6bMCDqeV_1", "DfkFu_1Dpof_3", "DebYX_bDni7_0"];

/** Copy is assembled from the shop's own captions (bio, «Не кожен образ створений, щоб бути скромним»,
 *  the Kovel opening post, «Обіймаємо кожну з вас»). No invented history or numbers. */
export default function AboutPage() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-hero-media">
          <Image src={edImg("DfJqaqrDvEY_0")} alt="" fill priority sizes="100vw" quality={85} className="about-img" />
        </div>
        <div className="about-hero-copy wrap">
          <p className="eyebrow">Про нас · online · offline</p>
          <h1 className="about-mast">
            <Wordmark animate />
          </h1>
          <p className="about-sub">Жіночий одяг і весь образ в одному магазині</p>
        </div>
      </section>

      <section className="wrap about-letter" data-reveal>
        <p className="eyebrow">Стиль, який говорить за тебе</p>
        <p className="letter-hi">Твій ідеальний гардероб</p>
        <div className="letter-body">
          <p>
            BUTIK — це місце, де образ складається повністю: шуба чи пальто, светр, джинси, сумка, берет і шарф. Ми підбираємо речі так, щоб вони легко поєднувалися між собою, — і
            показуємо ці поєднання щодня в наших зйомках.
          </p>
          <p>Не кожен образ створений, щоб бути скромним. Трохи фактури, трохи oversize і максимум характеру — або стримана класика, у якій звичайний вихід стає красивим.</p>
          <p>
            Ми працюємо онлайн по всій Україні та чекаємо вас у магазинах у Луцьку, Рівному й Ковелі — у просторах, де кожна деталь про стиль, настрій і вас.
          </p>
        </div>
        <p className="letter-sign">
          Обіймаємо кожну з вас — команда <Wordmark className="letter-word" />
        </p>
      </section>

      <section className="mosaic wrap" aria-label="Образи сезону">
        {MOSAIC.map((id, i) => (
          <div key={id} className="mosaic-item" data-reveal style={{ "--i": i } as React.CSSProperties}>
            <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="plx-img" />
          </div>
        ))}
      </section>

      <section className="wrap values">
        {[
          ["Весь образ", `Від верхнього одягу до аксесуарів — і ${LOOKS.length} готових поєднань цього сезону, які можна купити повністю або окремими речами.`],
          [`${STORES.length} магазини`, "Луцьк (ЦУМ і Північний ринок), Рівне (HAPPY.MALL) та Ковель (ТЦ «Classic»). Приходьте приміряти."],
          ["Бонуси та подарунки", "Telegram-бот з акціями й бонусами, подарункові сертифікати та розіграші для наших подруг в Instagram."],
        ].map(([h, p], i) => (
          <div key={h} className="value" data-reveal>
            <span className="value-n">0{i + 1}</span>
            <p className="value-t">{h}</p>
            <p className="muted">{p}</p>
          </div>
        ))}
      </section>

      <section className="wrap about-cta" data-reveal>
        <h2 className="display">
          BUTIK — твій стиль <em>у кожній деталі</em>
        </h2>
        <div className="info-ctas">
          <Link href="/catalog" className="btn btn-pink">
            До каталогу <IconArrow />
          </Link>
          <Link href="/stores" className="btn btn-line">
            Магазини
          </Link>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconDirect /> Direct
          </a>
        </div>
      </section>
    </div>
  );
}
