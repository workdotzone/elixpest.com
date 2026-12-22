import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata, pageUrl } from "@/lib/seo";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import Divider from "@/components/Divider";

const faqs: { q: string; a: string[]; list?: string[] }[] = [
  {
    q: "Q. How much does it cost for pest control services?",
    a: [
      "The average cost for Pest Control services ranges from. Rs. 600 to Rs. 1,400. Hiring a professional to control pests, you will likely spend between Rs. 600 to Rs. 1,400 depending upon services that you need. The price of pest control can be changed depends on the various pests, a period of time (one-time, yearly or more), and so on.",
    ],
  },
  {
    q: "Q. What chemicals do they use for pest control?",
    a: [
      "As a pest control services in Mumbai, Elix Pest uses only the best quality and safe chemical for pest removal. Check these below the most common active ingredient chemicals used in pest control.",
    ],
    list: [
      "Abamectin",
      "Cyfluthrin",
      "Fipronil",
      "Permethrin",
      "Bifenthrin",
      "Hydramethylnon",
      "Pyrethrum",
      "Boric Acid",
    ],
  },
  {
    q: "Q. How often should I get my home serviced for pest infestation?",
    a: [
      "It depends on the pest services. Usually, 1-2 times a year. That's how many times you should call for pest control services.",
    ],
  },
  {
    q: "Q. Should I clean my house before the pest control treatment?",
    a: [
      "No, ideally, you don't have to clean your house before the pest treatment. However, our pest professional can instruct you on certain hygiene steps to follow after the pest treatment.",
    ],
  },
  {
    q: "Q. How long do you have to stay out of your house after pest control?",
    a: [
      "Most pest control agency recommends that you are out of the home for 2-4 hours followed by at least 1/2 hour of emitting the home by opening the windows. Most insecticide spray or gel or chemical products recommend that you stay out of the treated area until it has had time to dry.",
    ],
  },
  {
    q: "Q. How long does the pest treatment last?",
    a: [
      "The pest treatment duration depends upon the types of pest infestation. Some of the pests get rid of after a single treatment while other pests such as bed bugs or fleas need 2-3 treatments, and some of the need approximately 2-3 weeks. At Elix Pest, we have all treatments scheduled out and you will pay at the time of each treatment.",
    ],
  },
  {
    q: "Q. How much do pest control agencies charge in Mumbai?",
    a: [
      "The cost of treatment differs according to the type and severity of pest infestation. Expect the basic treatment cost to range between Rs. 600 to Rs. 1,400.",
    ],
  },
  {
    q: "Q. What are the benefits of hiring pest control services?",
    a: ["Some of the benefits of hiring pest control are:"],
    list: [
      "An important reduction in repeated allergies and skin irritations.",
      "Reduced chance of contracting severe health problems like dengue, malaria, typhoid, and dysentery.",
      "An eco-friendly and healthier environment at both your home and your workplace.",
      "Better sleep, as sleep, is often disturbed when you know that pests are crawling about.",
    ],
  },
  {
    q: "Q. If my house is treated inside, when will it be safe for my children to crawl or play on the ground?",
    a: [
      "Generally 2 to 4 hours or until dry. The technician will inform you in advance of any precautions required by the label and our safety policy. If you have any questions you can always feel free to call our office.",
    ],
  },
];

export const metadata = pageMetadata({
  title: "Pest Control FAQs – Cost, Safety & Process",
  description:
    "Answers to common pest control questions: treatment cost, chemicals used, child safety, how long treatments last and how often to service your home.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <div>
      <JsonLd
        data={faqSchema(
          faqs.map((f) => ({
            q: f.q.replace(/^Q\.\s*/, ""),
            a: [...f.a, ...(f.list ?? [])].join(" "),
          })),
          pageUrl("/faq"),
        )}
      />
      <PageBanner
        title="Frequently Asked Questions"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "FAQ",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-bold uppercase text-2xl md:text-[32px] mb-4">
              Frequently Asked Questions <span className="text-theme-colored2">(FAQ)</span>
            </h2>
            <Divider className="mx-auto" />
          </div>
          <div className="max-w-4xl mx-auto">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="mb-8 pb-6"
                style={{
                  borderBottom: "1px dotted #ddd",
                }}
              >
                <h3
                  className="text-[18px] mb-3 text-[#333]"
                  style={{
                    fontFamily: "var(--font-slab), serif",
                    fontWeight: 600,
                  }}
                >
                  {item.q}
                </h3>
                {item.a.map((child, childIndex) => (
                  <p key={childIndex} className="text-gray-600 text-sm leading-relaxed mb-2">
                    {child}
                  </p>
                ))}
                {item.list && (
                  <ul className="text-gray-600 text-sm leading-relaxed">
                    {item.list.map((child, childIndex) => (
                      <li key={childIndex} className="flex gap-2 mb-1">
                        <i className="fa fa-check text-theme-colored2 mt-1" />
                        <span>{child}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
    </div>
  );
}
