import type { MetadataRoute } from "next";
import { DOCS } from "./content";
import { SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-28");
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: SITE_URL + "/resume" },
    ...DOCS.map((d) => ({ url: SITE_URL + d.path, lastModified, changeFrequency: "monthly" as const, priority: d.kind === "article" ? 0.6 : 0.8 })),
  ];
}
