import { preload } from "react-dom";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import Link from "next/link";

type Props = {
  title: string;
  image?: string;
  crumbs?: { label: string; to?: string }[];
  tall?: boolean;
  overlay?: number;
};

export default function PageBanner({
  title,
  image,
  crumbs = [],
  tall = false,
  overlay = 0.1,
}: Props) {
  // The banner is usually the largest element on screen, so fetch it early.
  if (image) preload(image, { as: "image", fetchPriority: "high" });
  const background = tall
    ? {
        backgroundImage: image ? `url('${image}')` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "50% 55px",
        backgroundRepeat: "no-repeat",
      }
    : {
        backgroundImage: image ? `url('${image}')` : undefined,
        backgroundSize: "auto",
        backgroundPosition: "0% 0%",
      };
  return (
    <section
      className="relative"
      style={{
        height: tall ? "482px" : "285px",
        ...background,
      }}
    >
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {!tall && (
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: `rgba(17, 17, 17, ${overlay})`,
          }}
        />
      )}
      <div
        className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-end"
        style={{
          paddingBottom: "65px",
        }}
      >
        <h1
          className="text-theme-colored2"
          style={{
            fontFamily: "var(--font-slab), serif",
            fontSize: tall ? "34px" : "36px",
            fontWeight: 600,
            lineHeight: 1.2,
            marginBottom: "10px",
            textTransform: tall ? "uppercase" : "none",
          }}
        >
          {title}
        </h1>
        <ol
          className="flex flex-wrap items-center gap-2 text-[14px] m-0"
          style={{
            listStyle: "none",
            paddingLeft: "40px",
          }}
        >
          {crumbs.map((item, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={index} className="flex items-center gap-2">
                {isLast || !item.to ? (
                  <span className={isLast ? "text-theme-colored2" : "text-white"}>
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.to}
                    className="text-white hover:text-theme-colored2 transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
                {!isLast && <i className="fa fa-caret-right text-theme-colored2 text-[11px]" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
