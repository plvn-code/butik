"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edImg } from "@/lib/catalog";
import { Wordmark } from "./Brand";

/** Three stories from the shop's autumn–winter shoots. Desktop: a triptych per slide; phones: the first frame. */
const SLIDES = [
  { frames: ["DfMk9brDu2X_0", "DfzqCtaiHnS_0", "DfjXX1DDjG9_0"], label: "Шуби та хутро", href: "/catalog?c=outer" },
  { frames: ["De1Zt2zjrId_0", "DebYX_bDni7_0", "DeG-bpBjram_0"], label: "Пальта сезону", href: "/catalog?c=outer&q=пальто" },
  { frames: ["DeWoOyaDkYa_1", "DeWrnyAjh2U_1", "DeU6bMCDqeV_1"], label: "Garden Muse — образи", href: "/looks" },
] as const;
const MS = 6500;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  return (
    <section className="hero" aria-label="BUTIK — жіночий одяг" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="hero-stage">
        {SLIDES.map((s, k) => (
          <div key={k} className={`hero-slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            {s.frames.map((f, n) => (
              <div key={f} className="hero-frame" style={{ "--n": n } as React.CSSProperties}>
                <Image src={edImg(f)} alt={n === 0 ? s.label : ""} fill priority={k === 0 && n === 0} loading={k === 0 && n > 0 ? "eager" : undefined} sizes={n === 0 ? "(max-width: 760px) 100vw, 34vw" : "34vw"} quality={85} className="hero-img" />
              </div>
            ))}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <p className="hero-kicker">
          <span>Осінь — зима 2026/27</span>
          <i />
          <span>Луцьк · Рівне · Ковель</span>
          <i />
          <span>Online</span>
        </p>
        <h1 className="hero-mast">
          <span className="sr-only">BUTIK — жіночий одяг і весь образ в одному магазині</span>
          <Wordmark className="hero-word" animate />
          <span className="hero-tag" aria-hidden>
            твій ідеальний гардероб
          </span>
        </h1>
        <div className="hero-bar">
          <Link href={SLIDES[i].href} className="hero-label">
            <span className="hero-count">
              {String(i + 1).padStart(2, "0")} — {String(SLIDES.length).padStart(2, "0")}
            </span>
            <span key={i} className="hero-label-t">
              {SLIDES[i].label}
            </span>
          </Link>
          <div className="hero-ctas">
            <Link href="/catalog" className="btn btn-ghost-w">
              Каталог
            </Link>
            <Link href="/looks" className="btn btn-ghost">
              Образи
            </Link>
          </div>
          <div className="hero-dots" role="tablist" aria-label="Слайди">
            {SLIDES.map((s, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={s.label} className={k === i ? "is-on" : ""} onClick={() => setI(k)} style={{ "--ms": `${MS}ms` } as React.CSSProperties}>
                <i key={k === i ? `on-${i}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
