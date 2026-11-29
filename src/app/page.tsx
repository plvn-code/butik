import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { ProductCard } from "@/components/ProductCard";
import { Marquee } from "@/components/Marquee";
import { LookCard } from "@/components/LookCard";
import { IconArrow, IconGift, IconInstagram, IconPin, IconTelegram } from "@/components/Icons";
import { CATEGORIES, LOOKS, PRODUCTS, byArt, edImg, getLook, img, newIn, toCard } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { STORES, site } from "@/lib/site";

const TILES = ["outer", "knit", "jackets", "dresses", "bags", "hats"] as const;
/** «GARDEN MUSE» — the October shoot; every look has a flat-lay frame */
const MUSE = [
  { look: "DeWoOyaDkYa", frame: "DeWoOyaDkYa_2" },
  { look: "DeU6bMCDqeV", frame: "DeU6bMCDqeV_3" },
  { look: "DeWnC_JDtIQ", frame: "DeWnC_JDtIQ_3" },
  { look: "DeWrnyAjh2U", frame: "DeWrnyAjh2U_2" },
  { look: "DeUjddBjnzj", frame: "DeUjddBjnzj_3" },
  { look: "DeWp8LtDpXz", frame: "DeWp8LtDpXz_2" },
  { look: "DeV-XwtDni4", frame: "DeV-XwtDni4_2" },
  { look: "DeROTrHDoM6", frame: "DeROTrHDoM6_2" },
];
const FURS = ["53 09389", "53 09388", "55 06508", "55 03671", "53 08618", "53 09108", "55 08916", "53 09143"];
const STORE_SHOTS = ["DfCKuDzuDae_0", "DfWsINlObDa_0", "DgSk0pNoDrC_0", "DgFDmGoomdd_0"];
const IG = ["DfkFu_1Dpof_3", "DfJqaqrDvEY_0", "De_W4NTjmbT_0", "DfzsZUpiJwZ_4", "DfJsG8Pjvi1_0", "De1Zt2zjrId_2"];

export default function Home() {
  const fresh = newIn().map(toCard);
  const knit = PRODUCTS.filter((p) => p.category === "knit").map(toCard);
  const bags = PRODUCTS.filter((p) => p.category === "bags" || p.category === "hats" || p.category === "acc").map(toCard);
  const looks = LOOKS.filter((l) => !l.flat).slice(0, 10);
  const furs = FURS.map(byArt).filter((p) => p !== null);
  const coat = byArt("55 07353");

  return (
    <>
      <Hero />

      <Marquee className="mq-line" items={["Шуби", "Пальта", "Дублянки", "Светри", "Жакети", "Сумки", "Головні убори", "Весь образ в одному магазині"]} />

      {/* ── new in: big shot + 2×2 ── */}
      <section className="sec" aria-labelledby="new-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">01 — Щойно в BUTIK</p>
            <h2 id="new-h" className="display">
              Новинки <em>сезону</em>
            </h2>
          </div>
          <Link href="/catalog?c=new" className="link-arrow">
            Усі новинки <IconArrow />
          </Link>
        </div>
        <div className="edit wrap">
          {coat && (
            <Link href={`/product/${coat.slug}`} className="edit-main" data-reveal>
              <div className="edit-media">
                <Image src={edImg("Df7P4pLjvsA_1")} alt="Сіре пальто оверсайз з кашеміровим шарфом" fill sizes="(max-width: 960px) 100vw, 50vw" quality={85} className="plx-img" />
              </div>
              <span className="edit-cap">
                <span>{coat.name}</span>
                <span>{formatPrice(coat.price)}</span>
              </span>
            </Link>
          )}
          <div className="edit-grid">
            {fresh
              .filter((c) => c.slug !== coat?.slug)
              .slice(0, 4)
              .map((c) => (
                <ProductCard key={c.slug} card={c} sizes="(max-width: 960px) 50vw, 24vw" />
              ))}
          </div>
        </div>
        <Rail cards={fresh.filter((c) => c.slug !== coat?.slug).slice(4, 16)} label="Новинки" />
      </section>

      {/* ── categories ── */}
      <section className="sec cats-sec" aria-labelledby="cat-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">02 — Категорії</p>
            <h2 id="cat-h" className="display">
              Весь образ — <em>з голови до ніг</em>
            </h2>
          </div>
          <Link href="/catalog" className="link-arrow">
            Весь каталог <IconArrow />
          </Link>
        </div>
        <div className="cats wrap">
          {TILES.map((id, i) => {
            const c = CATEGORIES.find((x) => x.id === id)!;
            const n = PRODUCTS.filter((p) => p.category === id).length;
            return (
              <Link key={c.id} href={`/catalog?c=${c.id}`} className="cat" data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                <Image src={img(c.cover)} alt={c.name} fill sizes="(max-width: 760px) 50vw, 33vw" className="cat-img" />
                <span className="cat-name">
                  <span>
                    {c.name}
                    <small>{n} моделей</small>
                  </span>
                  <IconArrow />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── manifesto ── */}
      <section className="mani" aria-labelledby="mani-h">
        <div className="wrap mani-in">
          <div className="mani-copy" data-reveal>
            <p className="eyebrow">03 — BUTIK</p>
            <h2 id="mani-h" className="display display-xl">
              Твій ідеальний
              <br />
              <em>гардероб</em>
            </h2>
            <p className="mani-text">
              Жіночий одяг і весь образ в одному магазині: від шуби й пальта до светра, сумки та капелюшка. Ми збираємо поєднання, у яких звичайний вихід стає красивим, — приходьте
              приміряти в наші магазини або замовляйте онлайн.
            </p>
            <dl className="facts">
              <div>
                <dt>4</dt>
                <dd>магазини в Луцьку, Рівному та Ковелі</dd>
              </div>
              <div>
                <dt>{site.followers}</dt>
                <dd>подруг BUTIK в Instagram</dd>
              </div>
              <div>
                <dt>{LOOKS.length}</dt>
                <dd>готових образів цього сезону</dd>
              </div>
              <div>
                <dt>6 900+</dt>
                <dd>публікацій з образами</dd>
              </div>
            </dl>
            <Link href="/about" className="link-arrow">
              Про BUTIK <IconArrow />
            </Link>
          </div>
          <div className="mani-media" data-reveal>
            <div className="mani-shot is-a">
              <Image src={edImg("De_W4NTjmbT_0")} alt="Бордове пальто з поясом" fill sizes="(max-width: 960px) 60vw, 26vw" className="plx-img" />
            </div>
            <div className="mani-shot is-b">
              <Image src={edImg("DfkFu_1Dpof_3")} alt="Образ із шкіряним беретом і бордовою сумкою" fill sizes="(max-width: 960px) 50vw, 20vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ── looks ── */}
      <section className="sec looks-sec" aria-labelledby="looks-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">04 — Образи</p>
            <h2 id="looks-h" className="display">
              Зібрали <em>за вас</em>
            </h2>
          </div>
          <Link href="/looks" className="link-arrow">
            Усі образи <IconArrow />
          </Link>
        </div>
        <div className="look-rail" role="list" aria-label="Образи">
          {looks.map((l) => (
            <div key={l.id} className="look-rail-item" role="listitem">
              <LookCard look={l} />
            </div>
          ))}
        </div>
      </section>

      {/* ── garden muse flat lays ── */}
      <section className="muse" aria-labelledby="muse-h">
        <div className="wrap muse-head" data-reveal>
          <p className="eyebrow">05 — Зйомка BUTIK · жовтень 2026</p>
          <h2 id="muse-h" className="muse-title">
            Garden <em>Muse</em>
          </h2>
          <p className="muse-text muted">Пухнасті шуби, невагомий мохер, мереживо й шоколадні акценти. Оберіть розкладку — і купуйте образ повністю або окремими речами.</p>
        </div>
        <div className="muse-grid wrap">
          {MUSE.map((m, i) => {
            const l = getLook(m.look);
            if (!l) return null;
            return (
              <Link key={m.look} href={`/looks/${m.look}`} className="muse-item" data-reveal style={{ "--i": i % 4 } as React.CSSProperties}>
                <span className="muse-media">
                  <Image src={edImg(m.frame)} alt={`Розкладка образу: ${l.items.map((x) => x.name.toLowerCase()).join(", ")}`} fill sizes="(max-width: 760px) 50vw, 25vw" />
                </span>
                <span className="muse-cap">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{formatPrice(l.total)}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── fur story ── */}
      <section className="story" aria-labelledby="story-h">
        <div className="story-media" data-reveal>
          <Image src={edImg("DfJqaqrDvEY_2")} alt="Дві подруги в шубах і хутряних шапках" fill sizes="(max-width: 960px) 100vw, 55vw" quality={85} className="plx-img" />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">06 — Fur coat edit</p>
          <h2 id="story-h" className="display display-xl">
            У кожної свій стиль.
            <br />
            <em>Слабкість до шуб</em> — спільна
          </h2>
          <ul className="story-list">
            {furs.map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`}>
                  <span>{p.name}</span>
                  <span>{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/catalog?c=outer" className="btn btn-pink">
            Верхній одяг
          </Link>
        </div>
      </section>

      {/* ── knitwear ── */}
      <section className="sec" aria-labelledby="knit-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">07 — The sweater edit</p>
            <h2 id="knit-h" className="display">
              Светри, у які <em>хочеться закутатись</em>
            </h2>
          </div>
          <Link href="/catalog?c=knit" className="link-arrow">
            Увесь трикотаж <IconArrow />
          </Link>
        </div>
        <Rail cards={knit} label="Светри та трикотаж" />
      </section>

      {/* ── bags & details ── */}
      <section className="bags wrap" aria-labelledby="bags-h">
        <div className="bags-media" data-reveal>
          <Image src={img("DfpddCcDka2_9")} alt="Червона шкіряна сумка з клапаном" fill sizes="(max-width: 960px) 100vw, 40vw" className="plx-img" />
        </div>
        <div className="bags-copy" data-reveal>
          <p className="eyebrow">08 — Деталі</p>
          <h2 id="bags-h" className="display display-xl">
            Сумки, берети
            <br />
            та <em>шарфи</em>
          </h2>
          <p className="muted">Деталь, яка змінює настрій усього образу: шкіряний берет, хутряний шарф чи сумка у вісьмох кольорах.</p>
          <div className="bags-grid">
            {bags.slice(0, 4).map((c) => (
              <ProductCard key={c.slug} card={c} sizes="(max-width: 960px) 50vw, 20vw" />
            ))}
          </div>
          <Link href="/catalog?c=bags" className="link-arrow">
            Усі сумки <IconArrow />
          </Link>
        </div>
      </section>

      {/* ── stores ── */}
      <section className="stores-sec" aria-labelledby="stores-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">09 — Офлайн</p>
            <h2 id="stores-h" className="display">
              Приходьте <em>приміряти</em>
            </h2>
          </div>
          <Link href="/stores" className="link-arrow">
            Усі магазини <IconArrow />
          </Link>
        </div>
        <div className="stores wrap">
          {STORES.map((s, i) => (
            <a key={s.id} href={s.map} target="_blank" rel="noopener noreferrer" className="store" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="store-media">
                <Image src={edImg(STORE_SHOTS[i])} alt="Магазин BUTIK" fill sizes="(max-width: 760px) 50vw, 25vw" />
              </span>
              <span className="store-city">{s.city}</span>
              <span className="store-mall">{s.mall}</span>
              <span className="store-addr">
                <IconPin /> {s.address}
                {s.note ? `, ${s.note}` : ""}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── gift + bot ── */}
      <section className="perks wrap" aria-label="Сертифікати та Telegram-бот">
        <Link href="/info/gift" className="perk perk-gift" data-reveal>
          <IconGift />
          <p className="eyebrow">Подарунок</p>
          <p className="perk-t">
            Твій стиль — <em>твій подарунок</em>
          </p>
          <p className="muted">Подарункові сертифікати BUTIK на 1 000, 1 500 та 2 000 ₴ — у фірмовому пакуванні. Діють у всіх магазинах.</p>
          <span className="link-arrow">
            Детальніше <IconArrow />
          </span>
        </Link>
        <a href={site.botUrl} target="_blank" rel="noopener noreferrer" className="perk perk-bot" data-reveal>
          <IconTelegram />
          <p className="eyebrow">@{site.bot}</p>
          <p className="perk-t">
            Telegram-бот <em>BUTIK</em>
          </p>
          <p className="muted">Актуальні акції, ваші бонуси та пошук речі за артикулом — бот покаже, у якому магазині вона є.</p>
          <span className="link-arrow">
            Відкрити бота <IconArrow />
          </span>
        </a>
      </section>

      {/* ── instagram ── */}
      <section className="insta" aria-labelledby="ig-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <IconInstagram /> @{site.instagram}
            </p>
            <h2 id="ig-h" className="display">
              Нові образи <em>щодня</em>
            </h2>
          </div>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
            <IconInstagram /> Підписатися
          </a>
        </div>
        <div className="insta-grid wrap">
          {IG.map((id, i) => (
            <a key={id} href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-item" data-reveal style={{ "--i": i } as React.CSSProperties} aria-label="Відкрити Instagram">
              <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 17vw" />
              <IconInstagram />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
