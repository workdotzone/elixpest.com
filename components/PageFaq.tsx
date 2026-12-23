import Divider from "@/components/Divider";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import type { Faq } from "@/lib/content";
import { faqSchema, pageUrl } from "@/lib/seo";

/** Questions and answers with matching structured data. */
export default function PageFaq({ items, path }: { items: Faq[]; path: string }) {
  return (
    <section className="bg-gray-100 py-16 md:py-20">
      <JsonLd data={faqSchema(items, pageUrl(path))} />
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
            Frequently Asked Questions <span className="text-theme-colored2">(FAQ)</span>
          </h2>
          <Divider className="mx-auto" />
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
