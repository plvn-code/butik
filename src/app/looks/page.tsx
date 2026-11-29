import type { Metadata } from "next";
import Link from "next/link";
import { LookCard } from "@/components/LookCard";
import { LOOKS } from "@/lib/catalog";
import { plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "Образи",
  description: "Готові образи BUTIK: шуби, пальта, светри, сумки й аксесуари в поєднаннях — купуйте весь образ або окремі речі.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function LooksPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const tab = sp.t === "flat" ? "flat" : sp.t === "shoot" ? "shoot" : "";
  const list = LOOKS.filter((l) => (tab === "flat" ? l.flat : tab === "shoot" ? !l.flat : true));
  const tabs = [
    { id: "", name: "Усі" },
    { id: "shoot", name: "Зйомки" },
    { id: "flat", name: "Розкладки" },
  ];
  return (
    <div className="catalog">
      <header className="cat-head wrap">
        <p className="eyebrow">
          Shop the look · {list.length} {plural(list.length, "образ", "образи", "образів")}
        </p>
        <h1 className="display display-xl">
          Образи <em>BUTIK</em>
        </h1>
        <p className="cat-lead muted">Поєднання, які ми зібрали для вас цього сезону. Кожну річ можна купити окремо — або забрати образ повністю.</p>
      </header>
      <div className="cat-bar">
        <nav className="chips wrap" aria-label="Тип образів">
          {tabs.map((t) => (
            <Link key={t.id || "all"} href={t.id ? `/looks?t=${t.id}` : "/looks"} className={`chip${tab === t.id ? " is-on" : ""}`} aria-current={tab === t.id ? "page" : undefined}>
              {t.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="looks-grid wrap">
        {list.map((l, i) => (
          <LookCard key={l.id} look={l} priority={i < 4} sizes="(max-width: 760px) 50vw, 25vw" />
        ))}
      </div>
    </div>
  );
}
