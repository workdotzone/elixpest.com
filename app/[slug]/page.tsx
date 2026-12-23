import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClientReviews from "@/components/ClientReviews";
import ContentBlocks from "@/components/ContentBlocks";
import CtaStrip from "@/components/CtaStrip";
import { SidebarForm } from "@/components/Forms";
import JsonLd from "@/components/JsonLd";
import LinkCloud from "@/components/LinkCloud";
import OtherServices from "@/components/OtherServices";
import PageBanner from "@/components/PageBanner";
import QuickAnswer from "@/components/QuickAnswer";
import Stats from "@/components/Stats";
import {
  faqBlocks,
  getLocation,
  getService,
  localities,
  locationAnswer,
  locationName,
  locations,
  serviceName,
  services,
  unlistedFaqs,
} from "@/lib/content";
import { locationSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { site } from "@/lib/site";

/** Serves every service page and every location page. */
type Props = { params: Promise<{ slug: string }> };

const locationBanner = "/wp-content/uploads/2026/03/pest-control-banner.webp";

export const dynamicParams = false;
export const generateStaticParams = () => [...services, ...locations].map(({ slug }) => ({ slug }));

function load(slug: string) {
  const service = getService(slug);
  if (service) {
    const name = serviceName(slug);
    return {
      page: service,
      banner: service.banner,
      crumb: name,
      parent: { label: "Services", to: "/services" },
      answer: service.answer,
      facts: [
        { label: "Areas", value: site.cities.join(", ") },
        { label: "Inspection", value: "Free, with the price confirmed before work starts" },
      ],
      schema: serviceSchema(service, name),
      nearby: [],
    };
  }
  const location = getLocation(slug);
  if (location) {
    return {
      page: location,
      banner: locationBanner,
      crumb: `Pest Control Services ${location.name}`,
      parent: { label: "Locations", to: "/locations" },
      answer: locationAnswer(location),
      facts: [{ label: "Areas we visit", value: localities(location) }],
      schema: locationSchema(location),
      nearby: location.nearby,
    };
  }
  notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { page, banner } = load(slug);
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/${slug}`,
    image: banner,
  });
}

export default async function ServiceOrLocationPage({ params }: Props) {
  const { slug } = await params;
  const { page, banner, crumb, parent, answer, facts, schema, nearby } = load(slug);
  return (
    <div>
      <JsonLd data={schema} />
      <PageBanner
        tall
        title={page.h1}
        image={banner}
        crumbs={[
          { label: "Home", to: "/" },
          parent,
          { label: crumb },
        ]}
      />
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Solutions" />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full lg:w-2/3 px-4 mb-10 lg:mb-0">
              <QuickAnswer answer={answer} facts={facts} />
              <ContentBlocks
                blocks={[...page.blocks, ...faqBlocks(unlistedFaqs(page.faq, page.blocks))]}
              />
              {nearby.length > 0 && (
                <p className="mt-8 text-[15px] leading-[1.8]">
                  We also provide pest control in nearby areas:{" "}
                  {nearby.map((near, i) => (
                    <span key={near}>
                      {i > 0 && (i === nearby.length - 1 ? " and " : ", ")}
                      <Link href={`/${near}`} className="text-theme-colored2 underline">
                        {locationName(near)}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
              <LinkCloud />
            </div>
            <div className="w-full lg:w-1/3 px-4">
              <div className="bg-theme-colored2 p-6 lg:sticky lg:top-32">
                <h3 className="text-white text-2xl font-semibold mt-0 mb-5">Book Your Time Now!</h3>
                <SidebarForm buttonClass="bg-transparent border border-white text-white font-semibold py-2.5 px-5 uppercase text-sm hover:bg-white hover:text-black transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <OtherServices />
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
      <Stats />
      <ClientReviews />
    </div>
  );
}
