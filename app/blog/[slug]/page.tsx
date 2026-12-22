import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { faqBlocks, formatDate, getPost, posts } from "@/lib/content";
import { pageMetadata, postSchema } from "@/lib/seo";
import Link from "next/link";
import Img from "@/components/Img";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import ContentBlocks from "@/components/ContentBlocks";
import Stats from "@/components/Stats";
import ClientReviews from "@/components/ClientReviews";
import { SidebarForm } from "@/components/Forms";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

/** "/pest-control-services-andheri" becomes "Pest Control Andheri". */
const linkLabel = (path: string) =>
  path
    .slice(1)
    .replace(/^pest-control-services?-/, "pest-control-")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    article: { published: post.date, section: post.category },
  });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const morePosts = posts.filter((p) => p.slug !== post.slug).slice(0, 4);
  return (
    <div>
      <JsonLd data={postSchema(post)} />
      <PageBanner
        tall={true}
        title={post.title}
        image={post.image}
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Blog",
            to: "/blog",
          },
          {
            label: post.category,
          },
        ]}
      />
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Solutions" />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full lg:w-2/3 px-4 mb-10 lg:mb-0">
              <p className="text-theme-colored2 text-xs font-semibold uppercase tracking-wide mb-6">
                <i className="fa fa-calendar mr-2" />
                {formatDate(post.date)}
                <span className="mx-2 text-gray-300">|</span>
                {post.category}
              </p>
              <Img src={post.image} alt={post.title} className="w-full h-auto mb-8" />
              <ContentBlocks blocks={post.blocks} />
              {post.faq && (
                <div className="mt-4">
                  <ContentBlocks blocks={faqBlocks(post.faq)} />
                </div>
              )}
              {post.related && post.related.length > 0 && (
                <div className="mt-10 border-t border-gray-200 pt-6">
                  <h3
                    className="mb-4"
                    style={{
                      fontFamily: "var(--font-slab), serif",
                      fontSize: "19px",
                      fontWeight: 600,
                      color: "#333",
                    }}
                  >
                    Related services and areas
                  </h3>
                  <ul className="flex flex-wrap gap-3">
                    {post.related.map((item) => (
                      <li key={item}>
                        <Link
                          href={item}
                          className="inline-block border border-gray-200 px-4 py-2 text-[14px] text-gray-600 hover:border-theme-colored2 hover:text-theme-colored2 transition-colors"
                        >
                          {linkLabel(item)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="w-full lg:w-1/3 px-4">
              <div className="bg-theme-colored2 p-6 mb-8">
                <h3 className="text-white text-2xl font-semibold mt-0 mb-5">Book Your Time Now!</h3>
                <SidebarForm buttonClass="bg-transparent border border-white text-white font-semibold py-2.5 px-5 uppercase text-sm hover:bg-white hover:text-black transition-colors" />
              </div>
              <div className="border border-gray-200 p-6">
                <h3
                  className="mb-4 mt-0"
                  style={{
                    fontFamily: "var(--font-slab), serif",
                    fontSize: "19px",
                    fontWeight: 600,
                    color: "#333",
                  }}
                >
                  More from our blog
                </h3>
                <ul className="space-y-4">
                  {morePosts.map((item) => (
                    <li
                      key={item.slug}
                      className="border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${item.slug}`}
                        className="text-[14px] leading-snug text-gray-700 hover:text-theme-colored2 transition-colors"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-gray-400 mt-1 mb-0">{formatDate(item.date)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
      <Stats />
      <ClientReviews />
    </div>
  );
}
