import { formatDate, posts } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Link from "next/link";
import Img from "@/components/Img";
import PageBanner from "@/components/PageBanner";

export const metadata = pageMetadata({
  title: "Pest Control Blog – Tips & Guides",
  description:
    "Pest control guides for Mumbai homes and businesses: treatment costs, safety for babies and pets, termite signs, monsoon pests and prevention tips.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div>
      <JsonLd
        data={pageSchema(
          "CollectionPage",
          "Pest control blog",
          "/blog",
          posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
        )}
      />
      <PageBanner
        title="Our Blog"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Blog",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Latest <span className="text-theme-colored2">News</span>
            </h2>
            <div className="w-20 h-[3px] bg-theme-colored2 mx-auto mb-5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
            </div>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Stay updated with the latest pest control tips, news, and insights from our expert
              team at Elix Pest.
            </p>
          </div>
          <div className="flex flex-wrap -mx-4">
            {posts.map((item) => (
              <div key={item.slug} className="w-full md:w-1/3 px-4 mb-8">
                <div className="bg-white border border-gray-200 shadow hover:shadow-lg transition-shadow h-full flex flex-col group">
                  <div className="relative overflow-hidden">
                    <Link href={`/blog/${item.slug}`}>
                      <Img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                    <div className="absolute bottom-0 left-0 bg-theme-colored2 text-white text-xs px-3 py-1.5">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-5 flex-grow">
                    <p className="text-theme-colored2 text-xs font-semibold mb-2">
                      <i className="fa fa-calendar mr-1.5" />
                      {formatDate(item.date)}
                    </p>
                    <h3 className="text-base font-bold mb-3 text-[#252525] leading-snug">
                      <Link
                        href={`/blog/${item.slug}`}
                        className="hover:text-theme-colored2 transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.excerpt}</p>
                  </div>
                  <div className="px-5 pb-5 pt-0">
                    <Link
                      href={`/blog/${item.slug}`}
                      className="text-theme-colored2 font-semibold text-sm hover:text-black transition-colors"
                    >
                      Read More<span className="sr-only"> about {item.title}</span>{" "}
                      <i className="fa fa-angle-double-right ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
