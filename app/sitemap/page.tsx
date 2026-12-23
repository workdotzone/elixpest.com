import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import { locations, posts } from "@/lib/content";
function LinkColumn({
  title: title,
  items: items,
}: {
  title: string;
  items: {
    path: string;
    name: string;
  }[];
}) {
  return (
    <div className="w-full sm:w-1/2 md:w-1/3 px-4 mb-10">
      <h2
        className="text-[20px] mb-4 text-[#333]"
        style={{
          fontFamily: "var(--font-slab), serif",
          fontWeight: 600,
        }}
      >
        {title}
      </h2>
      <ul className="text-sm">
        {items.map((item) => (
          <li key={item.path + item.name} className="mb-2">
            <Link
              href={item.path}
              className="text-gray-600 hover:text-theme-colored2 transition-colors"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
const services = [
    {
      path: "/commercial-pest-control",
      name: "Commercial Pest Control in Mumbai",
    },
    {
      path: "/residential-pest-control",
      name: "Residential Pest Control in Mumbai",
    },
    {
      path: "/bed-bugs-pest-control",
      name: "Bed Bugs Pest Control in Mumbai",
    },
    {
      path: "/termite-pest-control",
      name: "Termite Pest Control in Mumbai",
    },
    {
      path: "/cockroach-pest-control",
      name: "Cockroach Pest Control in Mumbai",
    },
    {
      path: "/mosquito-pest-control",
      name: "Mosquito Pest Control in Mumbai",
    },
    {
      path: "/wood-borer-pest-control",
      name: "Wood Borer Pest Control in Mumbai",
    },
    {
      path: "/spider-pest-control",
      name: "Spider Pest Control in Mumbai",
    },
    {
      path: "/fly-pest-control",
      name: "Fly Pest Control in Mumbai",
    },
    {
      path: "/lizard-pest-control",
      name: "Lizard Pest Control in Mumbai",
    },
    {
      path: "/rodent-pest-control",
      name: "Rodent Pest Control in Mumbai",
    },
  ],
  pages = [
    {
      path: "/",
      name: "Home",
    },
    {
      path: "/services",
      name: "Services",
    },
    {
      path: "/about-us",
      name: "About Us",
    },
    {
      path: "/clients",
      name: "Clients",
    },
    {
      path: "/testimonials",
      name: "Testimonials",
    },
    {
      path: "/contact",
      name: "Contact",
    },
    {
      path: "/booknow",
      name: "Book Now",
    },
    {
      path: "/blog",
      name: "Blog",
    },
    {
      path: "/locations",
      name: "Locations",
    },
    {
      path: "/faq",
      name: "FAQ",
    },
    {
      path: "/sitemap",
      name: "Sitemap",
    },
  ];
export const metadata = pageMetadata({
  title: "Sitemap – All Pest Control Pages",
  description:
    "Browse every Elix Pest Control page — services, pest treatments and all pest control locations across Mumbai, Thane, Navi Mumbai and Pune.",
  path: "/sitemap",
});
export default function SitemapPage() {
  let locationLinks = locations.map((item) => ({
      path: item.path,
      name: `Pest Control Services in ${item.name}`,
    })),
    half = Math.ceil(locationLinks.length / 2);
  return (
    <div>
      <PageBanner
        title="Sitemap"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Sitemap",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            <LinkColumn title="Pages" items={pages} />
            <LinkColumn title="Pest Services" items={services} />
            <div className="w-full px-4" />
            <LinkColumn title="Locations" items={locationLinks.slice(0, half)} />
            <LinkColumn title="Locations" items={locationLinks.slice(half)} />
            <LinkColumn
              title="Blog"
              items={posts.map((p) => ({
                path: `/blog/${p.slug}`,
                name: p.title,
              }))}
            />
          </div>
        </div>
      </section>
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
    </div>
  );
}
