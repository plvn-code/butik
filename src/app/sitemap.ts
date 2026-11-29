import type { MetadataRoute } from "next";
import { LOOKS, PRODUCTS } from "@/lib/catalog";
import { site } from "@/lib/site";
import { INFO } from "@/lib/info";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/catalog", "/looks", "/stores", "/about"].map((p) => ({ url: `${site.url}${p}` }));
  return [
    ...pages,
    ...Object.keys(INFO).map((s) => ({ url: `${site.url}/info/${s}` })),
    ...PRODUCTS.map((p) => ({ url: `${site.url}/product/${p.slug}` })),
    ...LOOKS.map((l) => ({ url: `${site.url}/looks/${l.id}` })),
  ];
}
