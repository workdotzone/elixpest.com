import type { MetadataRoute } from "next";
import { locations, posts, services } from "@/lib/content";
import { absolute, pageUrl } from "@/lib/seo";

const pages = [
  "/",
  "/services",
  "/locations",
  "/about-us",
  "/clients",
  "/testimonials",
  "/contact",
  "/booknow",
  "/blog",
  "/faq",
  "/sitemap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: pageUrl(path) })),
    ...services.map((s) => ({ url: pageUrl(`/${s.slug}`), images: [absolute(s.banner)] })),
    ...locations.map((l) => ({ url: pageUrl(l.path) })),
    ...posts.map((p) => ({
      url: pageUrl(`/blog/${p.slug}`),
      lastModified: p.date,
      images: [absolute(p.image)],
    })),
  ];
}
