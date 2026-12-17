import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getProducts } from "@/lib/data";
import { DIVISIONS, divisionHref } from "@/lib/divisions";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const staticPaths = ["", "/shop", "/services", ...DIVISIONS.map(divisionHref), "/about", "/contact", "/terms", "/privacy", "/refunds", "/shipping", "/disclaimer"];
  const products = await getProducts();
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${base}/shop/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
