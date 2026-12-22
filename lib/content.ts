import fs from "node:fs";
import path from "node:path";
import locationList from "@/content/location-list.json";
import serviceData from "@/content/services.json";

export type Block = {
  type: string;
  text?: string;
  src?: string;
  alt?: string;
  items?: string[];
  links?: { text: string; to: string }[];
};
export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  banner: string;
  title: string;
  h1: string;
  description: string;
  blocks: Block[];
  faq?: Faq[];
};
export type Location = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  blocks: Block[];
  city?: string;
  areas?: string[];
  faq?: Faq[];
  nearby: string[];
};
export type Post = {
  slug: string;
  title: string;
  metaTitle?: string;
  description: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
  blocks: Block[];
  faq?: Faq[];
  related?: string[];
};

const dir = (name: string) => path.join(process.cwd(), "content", name);
const readJson = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));

export const services = serviceData as Service[];
export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const locations = locationList.map((l) => ({ ...l, path: `/${l.slug}` }));
export const locationName = (slug: string) => locations.find((l) => l.slug === slug)?.name ?? slug;
export function getLocation(slug: string): Location | undefined {
  if (!locations.some((l) => l.slug === slug)) return undefined;
  return readJson(path.join(dir("locations"), `${slug}.json`));
}

/** Blog posts, newest first. Add a JSON file to content/blog to publish one. */
export const posts: Post[] = fs
  .readdirSync(dir("blog"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => readJson(path.join(dir("blog"), f)) as Post)
  .sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/** FAQs that are not already written into the page body. */
export const unlistedFaqs = (faq: Faq[] = [], blocks: Block[]) => {
  const headings = new Set(blocks.map((b) => b.text?.trim()));
  return faq.filter((f) => !headings.has(f.q.trim()));
};

export const faqBlocks = (faq: Faq[]): Block[] =>
  faq.length === 0
    ? []
    : [
        { type: "h2", text: "Frequently Asked Questions" },
        ...faq.flatMap((f) => [
          { type: "h3", text: f.q },
          { type: "p", text: f.a },
        ]),
      ];
