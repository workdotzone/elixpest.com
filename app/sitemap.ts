import type { MetadataRoute } from "next";
import { locations, posts, services } from "@/lib/content";
import { absolute, pageUrl } from "@/lib/seo";
import { site } from "@/lib/site";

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

const lastModified = site.updated;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: pageUrl(path), lastModified })),
    ...services.map((s) => ({
      url: pageUrl(`/${s.slug}`),
      lastModified,
      images: [absolute(s.banner)],
    })),
    ...locations.map((l) => ({ url: pageUrl(l.path), lastModified })),
    ...posts.map((p) => ({
      url: pageUrl(`/blog/${p.slug}`),
      lastModified: p.date,
      images: [absolute(p.image)],
    })),
  ];
}
