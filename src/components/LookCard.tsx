import Image from "next/image";
import Link from "next/link";
import { img, type Look } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";

/** A look tile: cover + second frame on hover, title, number of pieces and the total. */
export function LookCard({ look, sizes = "(max-width: 760px) 78vw, 26vw", priority = false }: { look: Look; sizes?: string; priority?: boolean }) {
  const n = look.items.length;
  return (
    <Link href={`/looks/${look.id}`} className={`look-card${look.flat ? " is-flat" : ""}`}>
      <span className="look-media">
        <Image src={img(look.photos[0])} alt={look.title} fill sizes={sizes} priority={priority} className="look-img" />
        {look.photos[1] && <Image src={img(look.photos[1])} alt="" fill sizes={sizes} className="look-img look-img-2" aria-hidden />}
        <span className="look-count">
          {n} {plural(n, "річ", "речі", "речей")}
        </span>
      </span>
      <span className="look-title">{look.title}</span>
      <span className="look-meta">
        <span className="look-names">{look.items.map((i) => i.name).join(" · ")}</span>
        <span>{formatPrice(look.total)}</span>
      </span>
    </Link>
  );
}
