import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Page Not Found – Elix Pest Control" };

export default function NotFound() {
  return (
    <div>
      <PageBanner
        title="Page Not Found"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "404",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 mb-6">
            Sorry, the page you are looking for could not be found. It may have been moved or
            removed.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="text-white text-[13px] py-2.5 px-5"
              style={{
                backgroundColor: "#202c45",
              }}
            >
              Go to Home
            </Link>
            <Link href="/services" className="text-white text-[13px] py-2.5 px-5 bg-theme-colored2">
              View Our Services
            </Link>
            <Link
              href="/contact"
              className="text-white text-[13px] py-2.5 px-5"
              style={{
                backgroundColor: "#202c45",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
