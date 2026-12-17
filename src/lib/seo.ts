import { SITE_URL } from "./site-data";

type Crumb = { name: string; path: string };

/** schema.org BreadcrumbList for a page, starting at Home. Google can show it
    in search results as "Kinesphere › Physiotherapy › Sports Physiotherapy". */
export function breadcrumbLd(...trail: Crumb[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.path}`,
      })),
    }),
  };
}

export const PHYSIO_CRUMB: Crumb = { name: "Physiotherapy", path: "/physiotherapy" };
export const GYM_CRUMB: Crumb = { name: "Gym", path: "/gym" };
