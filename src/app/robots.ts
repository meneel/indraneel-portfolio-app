import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

// Open to every crawler, AI answer engines included: being found and quoted is the point of the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
