import JsonLd from "@/components/JsonLd";
import PageFaq from "@/components/PageFaq";
import { pageFaqs } from "@/lib/page-faqs";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Link from "next/link";
import Img from "@/components/Img";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import Divider from "@/components/Divider";

const services = [
  {
    path: "/mosquito-pest-control",
    name: "Mosquito Pest Control",
    alt: "Mosquito Pest Control Services",
    img: `/wp-content/themes/elixpest/images/pest-control/services/mosquito-pest-control.jpg`,
    desc: "Mosquitoes are responsible for causing so many several diseases like malaria, dengue, and chikungunya.",
  },
  {
    path: "/bed-bugs-pest-control",
    name: "Bed Bugs Pest Control",
    alt: "Pest Control for Bed Bugs",
    img: `/wp-content/themes/elixpest/images/pest-control/services/bedbug-pest-control.jpg`,
    desc: "Bed bugs can be the most annoying insects as they're extremely small, oval, brownish and difficult to spot.",
  },
  {
    path: "/termite-pest-control",
    name: "Pre-Termite Pest Control",
    alt: "Construction Termite Pest Control",
    img: `/wp-content/themes/elixpest/images/pest-control/services/post-pre-termite-control.jpg`,
    desc: "Termite pre/post construction treatment is to create a chemical barrier below and around building.",
  },
  {
    path: "/wood-borer-pest-control",
    name: "Wood Borer Pest Control",
    alt: "House wood boring beetles control",
    img: `/wp-content/themes/elixpest/images/pest-control/services/wood-borer-control.jpg`,
    desc: "Wood borer beetles are damaging pests that destroy your wooden articles such as furniture.",
  },
  {
    path: "/rodent-pest-control",
    name: "Rodent Pest Control",
    alt: "Mouse Rodent Pest Control Services",
    img: `/wp-content/themes/elixpest/images/pest-control/services/rodent-control-services.jpg`,
    desc: "Rodents are very dangerous pests at home. They're carrying deadly diseases at home.",
  },
  {
    path: "/cockroach-pest-control",
    name: "Cockroach Pest Control",
    alt: "Pest Control for Cockroach",
    img: `/wp-content/themes/elixpest/images/pest-control/services/pest-control-for-cockroach.jpg`,
    desc: "Cockroaches are one of the worst household pests. It never stops trying to get enter into your home.",
  },
  {
    path: "/spider-pest-control",
    name: "Spider Pest Control",
    alt: "Pest Control for Spider Near me",
    img: `/wp-content/themes/elixpest/images/pest-control/services/spider-pest-control.jpg`,
    desc: "Spider pest control services comprises of spraying at the ceiling level and corners pesticides are sprayed.",
  },
  {
    path: "/lizard-pest-control",
    name: "Lizard Pest Control",
    alt: "Pest Control for Lizard Near me",
    img: `/wp-content/themes/elixpest/images/pest-control/services/lizard-pest-control.jpg`,
    desc: "Lizards are actually a creepy cold-blooded reptile but often considered as pests.",
  },
  {
    path: "/fly-pest-control",
    name: "Fly Pest Control",
    alt: "Pest Control for Flies Near me",
    img: `/wp-content/themes/elixpest/images/pest-control/services/house-fly-pest-control.jpg`,
    desc: "We treat Bluebottle flies, House flies, Flesh flies, Drain flies and Fruit flies by chemical control.",
  },
  {
    path: "/termite-pest-control",
    name: "Post-Termite Pest Control",
    alt: "Construction Termite Pest Control",
    img: `/wp-content/themes/elixpest/images/pest-control/services/post-pre-termite-control.jpg`,
    desc: "Termite pre/post construction treatment is to create a chemical barrier below and around building.",
  },
  {
    path: "/commercial-pest-control",
    name: "Commercial Pest Control",
    alt: "Commercial Pest Control Services Near Me",
    img: `/wp-content/themes/elixpest/images/pest-control/services/commercial-pest-control.jpg`,
    desc: "Pests can be very dangerous insects for your commercial property.",
  },
  {
    path: "/residential-pest-control",
    name: "Residential Pest Control",
    alt: "Residential Pest Control Services Near Me",
    img: `/wp-content/themes/elixpest/images/pest-control/services/residential-pest-control.jpg`,
    desc: "Nobody wants to deal with pests in their residential properties.",
  },
];
export const metadata = pageMetadata({
  title: "Pest Control Services in Mumbai & Thane",
  description:
    "Commercial and residential pest control plus cockroach, termite, mosquito, bed bug, fly, wood borer, lizard, spider and rodent treatment in Mumbai.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      <JsonLd data={pageSchema("CollectionPage", "Pest control services", "/services", services)} />
      <PageBanner
        title="Our Pest Services"
        image={`/wp-content/themes/elixpest/images/bg/our-pest-services.jpg`}
        overlay={0.4}
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Pest Services",
          },
        ]}
      />
      <CtaStrip />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-bold uppercase text-2xl md:text-[32px] mb-4">
              Our Pest Control Solutions <span className="text-theme-colored2">in Mumbai</span>
            </h2>
            <Divider className="mx-auto" />
          </div>
          <div className="flex flex-wrap -mx-4">
            {services.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/3 px-4 mb-10">
                <div className="group">
                  <div className="relative overflow-hidden">
                    <Link href={item.path}>
                      <Img
                        src={item.img}
                        alt={item.alt}
                        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                  </div>
                  <h3
                    className="text-[24px] mt-5 mb-3"
                    style={{
                      fontFamily: "var(--font-slab), serif",
                      fontWeight: 600,
                    }}
                  >
                    <Link
                      href={item.path}
                      className="text-[#333] hover:text-theme-colored2 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.desc}</p>
                  <Link
                    href={item.path}
                    className="inline-block bg-theme-colored2 text-white text-[13px] py-2 px-4 hover:bg-[#202c45] transition-colors"
                    style={{
                      borderRadius: "3px",
                    }}
                  >
                    Read more<span className="sr-only"> about {item.name}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PageFaq items={pageFaqs.services} path="/services" />
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
    </div>
  );
}
