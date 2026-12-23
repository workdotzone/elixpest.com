import JsonLd from "@/components/JsonLd";
import PageFaq from "@/components/PageFaq";
import { pageFaqs } from "@/lib/page-faqs";
import { breadcrumbSchema, pageMetadata, pageSchema } from "@/lib/seo";
import Link from "next/link";
import { locations } from "@/lib/content";

const perColumn = Math.ceil(locations.length / 4);
const columns = [0, 1, 2, 3].map((i) => locations.slice(i * perColumn, (i + 1) * perColumn));

export const metadata = pageMetadata({
  title: "Pest Control Areas in Mumbai & Thane",
  description:
    `Find pest control near you: choose from ${locations.length} areas we serve across Mumbai, Thane, Navi Mumbai and Pune, with a free inspection.`,
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <div>
      <JsonLd
        data={[
          pageSchema(
            "CollectionPage",
            "Pest control locations",
            "/locations",
            locations.map((l) => ({ name: `Pest control in ${l.name}`, path: l.path })),
          ),
          breadcrumbSchema([{ label: "Home", to: "/" }, { label: "Locations" }]),
        ]}
      />
      <section
        className="relative py-16 md:py-28 bg-cover bg-center"
        style={{
          backgroundImage: `url('/wp-content/themes/elixpest/images/bg/about-our-company.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="w-full md:w-1/2">
            <h1 className="text-theme-colored2 text-3xl md:text-4xl font-semibold mb-3">
              Our Locations
            </h1>
            <ol className="flex flex-wrap text-white gap-2 text-sm">
              <li>
                <Link href="/" className="hover:text-theme-colored2 transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-theme-colored2">Locations</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Pest Control Services <span className="text-theme-colored2">Across Mumbai</span>
            </h2>
            <div className="w-20 h-[3px] bg-theme-colored2 mx-auto mb-5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
            </div>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto leading-relaxed">
              Elix Pest provides professional pest control services across Mumbai and surrounding
              areas. Click on your location to learn more about our services near you.
            </p>
          </div>
          <div className="flex flex-wrap -mx-4">
            {columns.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8">
                <ul className="space-y-3">
                  {item.map((child) => (
                    <li key={child.path}>
                      <Link
                        href={child.path}
                        className="flex items-center text-gray-600 hover:text-theme-colored2 transition-colors text-sm border border-gray-200 p-3 hover:border-theme-colored2 group"
                      >
                        <span className="w-1.5 h-1.5 bg-theme-colored2 rounded-full mr-3 flex-shrink-0 group-hover:scale-125 transition-transform" />
                        Pest Control {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PageFaq items={pageFaqs.locations} path="/locations" />
      <section className="bg-theme-colored2">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-wrap items-center justify-between">
            <div className="w-full md:w-3/4 text-center md:text-left mb-3 md:mb-0">
              <span className="text-white font-semibold text-xl md:text-2xl">
                100% Secure, Safety and Eco-Friendly Pest Solutions
              </span>
            </div>
            <div className="w-full md:w-1/4 text-center md:text-right">
              <Link
                href="/booknow"
                className="inline-block bg-[#252525] text-white font-semibold py-3 px-6 hover:bg-black transition-colors"
              >
                Book Now! <span className="ml-2">»</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
