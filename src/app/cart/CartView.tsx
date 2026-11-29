"use client";

import Link from "next/link";
import { BagLines, BagTotal } from "@/components/BagDrawer";
import { plural } from "@/lib/format";
import { useStore } from "@/lib/store";

export function CartView() {
  const { bag, count, ready } = useStore();
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{ready && count > 0 ? `${count} ${plural(count, "річ", "речі", "речей")}` : "BUTIK"}</p>
        <h1 className="display display-xl">Кошик</h1>
      </header>
      {ready && bag.length === 0 ? (
        <div className="empty">
          <p className="display-s">Тут поки порожньо</p>
          <p className="muted">Зазирніть у новинки сезону.</p>
          <Link href="/catalog?c=new" className="btn btn-pink">
            Новинки
          </Link>
        </div>
      ) : (
        <div className="cart">
          <BagLines />
          <aside className="cart-side">
            <BagTotal />
            <p className="muted small">Менеджер підтвердить наявність, колір і розмір та надішле реквізити. Нова пошта по всій Україні або самовивіз із магазину.</p>
            <Link href="/checkout" className="btn btn-pink btn-block">
              Оформити замовлення
            </Link>
            <Link href="/catalog" className="btn btn-line btn-block">
              Продовжити покупки
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
