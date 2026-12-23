import type { Metadata } from "next";
import { serviceName, services } from "./content";
import type { Faq, Location, Post, Service } from "./content";
import { site } from "./site";

export const absolute = (path: string) => `${site.url}${path}`;
export const pageUrl = (path: string) => absolute(path.endsWith("/") ? path : `${path}/`);

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Use the title exactly as given, without the brand suffix. */
  absoluteTitle?: boolean;
  article?: { published: string; section: string };
};

export function pageMetadata({
  title,
  description,
  path,
  image = site.ogImage,
  absoluteTitle,
  article,
}: PageMeta): Metadata {
  // Google cuts titles at roughly 60 characters, so use the longest brand that fits.
  const fullTitle = absoluteTitle
    ? title
    : ([site.name, site.alternateNames[0]]
        .map((brand) => `${title} – ${brand}`)
        .find((t) => t.length <= 60) ?? title);
  const url = pageUrl(path);
  const shared = {
    title: fullTitle,
    description,
    url,
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: absolute(image), alt: title }],
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.published,
          section: article.section,
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absolute(image)],
    },
  };
}

const organizationId = `${site.url}/#organization`;
const businessId = `${site.url}/#business`;
const cities = site.cities.map((name) => ({ "@type": "City", name }));
const address = {
  "@type": "PostalAddress",
  streetAddress: site.streetAddress,
  addressLocality: site.addressLocality,
  addressRegion: site.addressRegion,
  postalCode: site.postalCode,
  addressCountry: site.addressCountry,
};

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: site.alternateNames,
      address,
      url: `${site.url}/`,
      logo: absolute(site.logo),
      email: site.email,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.telephone,
        contactType: "customer service",
        areaServed: "IN",
      },
      sameAs: site.sameAs,
    },
    {
      // schema.org has no pest control type; this is the closest valid one.
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: site.name,
      alternateName: site.alternateNames,
      url: `${site.url}/`,
      image: absolute(site.logo),
      logo: absolute(site.logo),
      telephone: site.telephone,
      email: site.email,
      priceRange: site.priceRange,
      parentOrganization: { "@id": organizationId },
      address,
      sameAs: site.sameAs,
      areaServed: cities,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.opens,
        closes: site.closes,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Pest control services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", "@id": `${pageUrl(`/${s.slug}`)}#service`, name: serviceName(s.slug) },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: site.alternateNames,
      url: `${site.url}/`,
      inLanguage: "en-IN",
      publisher: { "@id": organizationId },
    },
  ],
};

/** Describes a fixed page and, for listing pages, what it lists. */
export const pageSchema = (
  type: "AboutPage" | "ContactPage" | "CollectionPage",
  name: string,
  path: string,
  items?: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${pageUrl(path)}#page`,
  name,
  url: pageUrl(path),
  inLanguage: "en-IN",
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": businessId },
  ...(items && {
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: pageUrl(item.path),
      })),
    },
  }),
});

export const faqSchema = (faq: Faq[], url: string) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export function breadcrumbSchema(crumbs: { label: string; to?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.to ? { item: pageUrl(c.to) } : {}),
    })),
  };
}

const service = (
  name: string,
  path: string,
  description: string,
  areaServed: object[],
  serviceType: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pageUrl(path)}#service`,
  name,
  serviceType,
  url: pageUrl(path),
  description,
  provider: { "@id": businessId },
  areaServed,
});

export const serviceSchema = (s: Service, name: string) => [
  service(`${name} in Mumbai`, `/${s.slug}`, s.description, cities, name),
  ...(s.faq?.length ? [faqSchema(s.faq, pageUrl(`/${s.slug}`))] : []),
];

export const locationSchema = (l: Location) => [
  service(
    `Pest Control in ${l.name}`,
    `/${l.slug}`,
    l.description,
    [l.city ?? l.name, ...(l.areas ?? [])].map((name) => ({ "@type": "Place", name })),
    "Pest Control",
  ),
  ...(l.faq?.length ? [faqSchema(l.faq, pageUrl(`/${l.slug}`))] : []),
];

export function postSchema(p: Post) {
  const url = pageUrl(`/blog/${p.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: p.title,
      description: p.description,
      image: absolute(p.image),
      datePublished: p.date,
      dateModified: p.date,
      mainEntityOfPage: url,
      articleSection: p.category,
      inLanguage: "en-IN",
      author: { "@id": organizationId },
      publisher: { "@id": organizationId },
    },
    ...(p.faq?.length ? [faqSchema(p.faq, url)] : []),
  ];
}
