import locationList from "../content/location-list.json";
import legacy from "../content/redirects.json";
import services from "../content/services.json";

/** Permanent redirects from the PHP and WordPress versions of the site. */
type Rule = { source: string; destination: string };

const isFile = (path: string) => /\.[a-z0-9]+$/i.test(path);
// Next.js adds a missing trailing slash first, except on paths that look like files.
const slash = (path: string) => (path.endsWith("/") || isFile(path) ? path : `${path}/`);
const rule = (source: string, destination: string): Rule => ({
  source: slash(source),
  destination: slash(destination),
});

const fixedPages = [
  "about-us",
  "blog",
  "booknow",
  "clients",
  "contact",
  "faq",
  "locations",
  "services",
  "sitemap",
  "testimonials",
];

/** /termite-pest-control.php and so on: every page, at its old PHP address. */
const phpPages: Rule[] = [
  ...["index", "home"].map((name) => rule(`/${name}\\.php`, "/")),
  ...[...fixedPages, ...services.map((s) => s.slug), ...locationList.map((l) => l.slug)].map(
    (slug) => rule(`/${slug}\\.php`, `/${slug}`),
  ),
  ...Object.entries(legacy)
    .filter(([from]) => !from.startsWith("/blog/"))
    .map(([from, to]) => rule(`${from}\\.php`, to)),
];

// WordPress had pages such as /termite-pest-control-airoli/. The area page replaces them.
const areaServices = [
  ...services.map((s) => s.slug),
  "herbal-pest-control",
  "honey-bee-control",
  "pest-control-services-in",
].join("|");
const areaPages: Rule[] = ["pest-control-services", "pest-control-service"].map((prefix) => {
  const areas = locationList
    .filter((l) => l.slug.startsWith(`${prefix}-`))
    .map((l) => l.slug.slice(prefix.length + 1));
  return rule(`/:service(${areaServices})-:area(${areas.join("|")})/`, `/${prefix}-:area`);
});

const wordpress: Rule[] = [
  rule("/hello-world", "/blog"),
  rule("/thankyou", "/contact"),
  rule("/honey-bee-control-baramati", "/pest-control-services-pune"),
  rule("/herbal-pest-control-hadapsar", "/pest-control-services-pune"),
  rule("/honey-bee-control-karjat", "/locations"),
  ...["category", "tag", "author", "feed"].map((t) => rule(`/${t}/:path*`, "/blog")),
  ...["category", "tag", "author", "page", "feed"].map((t) => rule(`/blog/${t}/:path*`, "/blog")),
  rule("/:year(20\\d{2})/:path*", "/blog"),
  rule("/blog/:year(20\\d{2})/:path*", "/blog"),
  ...["wp-sitemap", "sitemap_index", "page-sitemap", "post-sitemap"].map((name) => ({
    source: `/${name}.xml`,
    destination: "/sitemap.xml",
  })),
];

// The PHP site kept its images in /images; the same files now live with the theme.
const theme = "/wp-content/themes/elixpest/images";
const images: Rule[] = [
  {
    source:
      "/images/pest-control/icon/:pest(bedbug|cockroach|fly|lizard|mosquito|rodent|spider|termite|woodborer).png",
    destination: `${theme}/pest-control/picon/:pest.png`,
  },
  {
    source: "/images/:folder(certificates|clients|pest-control)/:path*",
    destination: `${theme}/:folder/:path*`,
  },
  { source: "/images/:logo(elixpest|elixpest-logo).png", destination: `${theme}/:logo.png` },
  { source: "/images/favicon.ico", destination: "/favicon.ico" },
  { source: "/images/:icon(apple-touch-icon.*).png", destination: "/apple-touch-icon.png" },
];

export const redirects = [
  ...Object.entries(legacy).map(([from, to]) => rule(from, to)),
  ...phpPages,
  ...areaPages,
  ...wordpress,
  ...images,
].map((r) => ({ ...r, permanent: true }));
