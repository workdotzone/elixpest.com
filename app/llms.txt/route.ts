import { locations, posts, serviceName, services } from "@/lib/content";
import { pageUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text guide to the site for AI assistants (llmstxt.org). */
export function GET() {
  const link = (name: string, path: string, note?: string) =>
    `- [${name}](${pageUrl(path)})${note ? `: ${note}` : ""}`;
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.name} (also written ${site.alternateNames.join(" or ")}) is a pest control company based in ${site.addressLocality}. It treats homes, housing societies and businesses in ${site.cities.slice(0, -1).join(", ")} and ${site.cities.at(-1)}.`,
    "",
    `- Phone: ${site.phoneDisplay}`,
    `- Email: ${site.email}`,
    `- Address: ${site.streetAddress}, ${site.addressLocality}, ${site.addressRegion} ${site.postalCode}, India`,
    `- Hours: ${site.hoursSpoken}, every day`,
    "- Inspection: free; the price is confirmed before work starts",
    "",
    "## Main pages",
    "",
    link("Book a visit", "/booknow"),
    link("Contact", "/contact"),
    link("Questions and answers", "/faq", "cost, chemicals, safety and how often to treat"),
    link("About the company", "/about-us"),
    link("All services", "/services"),
    link("All locations", "/locations"),
    "",
    "## Services",
    "",
    ...services.map((s) => link(serviceName(s.slug), `/${s.slug}`, s.answer.a)),
    "",
    "## Guides",
    "",
    ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)),
    "",
    "## Areas served",
    "",
    ...locations.map((l) => link(`Pest control in ${l.name}`, l.path)),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
