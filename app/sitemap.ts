import type { MetadataRoute } from "next";
import { services } from "./data/services";
import { getApprovedCaseStudies } from "./data/case-studies";
import { siteOrigin } from "./data/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/work", "/privacy", ...services.map(s => `/services/${s.slug}`), ...getApprovedCaseStudies().map(s => `/work/${s.slug}`)].map(path => ({ url: `${siteOrigin}${path}` })); }
