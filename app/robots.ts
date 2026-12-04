import type { MetadataRoute } from "next";
import { siteIndexable, siteOrigin } from "./data/site";

export default function robots(): MetadataRoute.Robots {
  return siteIndexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: siteOrigin + "/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
