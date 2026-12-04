export const siteOrigin = "https://www.therapidnest.com";

export const siteIndexable = process.env.VERCEL_ENV !== "preview"
  && process.env.SITE_INDEXABLE !== "false"
  && (process.env.VERCEL_ENV === "production" || process.env.SITE_INDEXABLE === "true");

export const socialImages = [{ url: "/Rapidnest.png", alt: "RapidNest Software Solutions" }];

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, siteOrigin).href,
    })),
  };
}
