// Crawls a running site and checks every sitemap URL, internal link, image and
// redirect. Usage: npm run build && npm start, then: npm run check:seo
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3000";
const live = "https://elixpest.com";
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);
const get = (url) => fetch(base + url, { redirect: "manual" });

async function pool(items, worker, size = 12) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (queue.length) await worker(queue.shift());
    }),
  );
}
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const decode = (s = "") =>
  s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

const sitemap = await (await get("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(live, ""));
const links = new Map();
const images = new Map();
const seen = { title: new Map(), description: new Map() };
const schemaTypes = {};

await pool(urls, async (url) => {
  const res = await get(url);
  if (res.status !== 200) return fail(url, `status ${res.status}`);
  const html = await res.text();
  const metas = html.match(/<meta [^>]*>/g) ?? [];
  const meta = (key) =>
    decode(attr(metas.find((m) => attr(m, "name") === key || attr(m, "property") === key) ?? "", "content"));

  const title = decode(html.match(/<title>([^<]*)/)?.[1]);
  const description = meta("description");
  for (const [kind, value, max] of [["title", title, 70], ["description", description, 160]]) {
    if (!value) fail(url, `no ${kind}`);
    if (value.length > max) fail(url, `${kind} is ${value.length} characters`);
    if (seen[kind].has(value)) fail(url, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, url);
  }
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  if (canonical !== live + url) fail(url, `canonical is ${canonical}`);
  if (/noindex/.test(meta("robots"))) fail(url, "noindex");
  for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card"])
    if (!meta(key)) fail(url, `no ${key}`);
  if (meta("og:image")) images.set(meta("og:image").replace(live, ""), url);

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) fail(url, `${h1} h1 tags`);
  for (const tag of html.match(/<img [^>]*>/g) ?? []) {
    if (attr(tag, "alt") === undefined) fail(url, `image without alt: ${attr(tag, "src")}`);
    images.set(decode(attr(tag, "src")), url);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
    for (const item of [JSON.parse(json)].flat()) {
      const type = item["@type"] ?? "@graph";
      schemaTypes[type] = (schemaTypes[type] ?? 0) + 1;
      if (type !== "FAQPage") continue;
      const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ""));
      for (const q of item.mainEntity)
        if (!visible.includes(q.name)) fail(url, `FAQ not visible on page: ${q.name}`);
    }
  for (const tag of html.match(/<a [^>]*>/g) ?? []) {
    const href = decode(attr(tag, "href"));
    if (href.startsWith("/")) links.set(href.split("#")[0], url);
  }
});

await pool(links.keys(), async (href) => {
  const { status } = await get(href);
  if (status !== 200) fail(links.get(href), `link to ${href} returns ${status}`);
});
await pool(
  [...images.keys()].filter((src) => src?.startsWith("/")),
  async (src) => {
    const { status } = await get(src);
    if (status !== 200) fail(images.get(src), `image ${src} returns ${status}`);
  },
  6,
);
for (const url of urls) if (url !== "/" && !links.has(url)) fail(url, "no internal links to this page");

const redirects = JSON.parse(
  fs.readFileSync(path.join(import.meta.dirname, "..", "content", "redirects.json"), "utf8"),
);
await pool(
  Object.entries(redirects).map(([from, to]) => [`${from}/`, to]),
  async ([from, to]) => {
    const res = await get(from);
    const target = (res.headers.get("location") ?? "").replace(base, "");
    if (res.status !== 308 || target !== `${to}/`) fail(from, `${res.status} to ${target}, expected ${to}/`);
  },
);
// Old PHP addresses must reach the live page in one step.
const legacyPhp = urls
  .filter((url) => !url.startsWith("/blog/") || url === "/blog/")
  .map((url) => [url === "/" ? "/index.php" : `${url.slice(0, -1)}.php`, url]);
const oldPages = [
  ["/pest-control-services-worli.php", "/pest-control-service-worli/"],
  ["/termite-pest-control-airoli/", "/pest-control-services-airoli/"],
  ["/herbal-pest-control-byculla/", "/pest-control-service-byculla/"],
  ["/pest-control-services-in-naigaon/", "/pest-control-services-naigaon/"],
  ["/author/admin/", "/blog/"],
  ["/blog/2024/12/page/2/", "/blog/"],
  ["/2026/02/", "/blog/"],
  ["/wp-sitemap.xml", "/sitemap.xml"],
];
await pool([...legacyPhp, ...oldPages], async ([from, to]) => {
  const res = await get(from);
  const target = (res.headers.get("location") ?? "").replace(base, "");
  if (res.status !== 308 || target !== to) fail(from, `${res.status} to ${target}, expected ${to}`);
});
for (const file of ["/llms.txt", "/robots.txt"]) {
  const { status } = await get(file);
  if (status !== 200) fail(file, `status ${status}`);
}
const missing = await get("/this-page-does-not-exist/");
if (missing.status !== 404) fail("missing page", `status ${missing.status}`);

console.log(`${urls.length} pages, ${links.size} internal links, ${images.size} images, ${Object.keys(redirects).length + legacyPhp.length + oldPages.length} redirects`);
console.log("Structured data:", schemaTypes);
console.log(problems.length ? `${problems.length} problems\n${problems.slice(0, 60).join("\n")}` : "No problems found");
process.exit(problems.length ? 1 : 0);
