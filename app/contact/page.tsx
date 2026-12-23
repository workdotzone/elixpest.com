import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import PageFaq from "@/components/PageFaq";
import { pageFaqs } from "@/lib/page-faqs";
import { site } from "@/lib/site";
import PageBanner from "@/components/PageBanner";
import { EnquiryForm } from "@/components/Forms";

const socials = [
  {
    icon: "fa-facebook",
    url: "https://www.facebook.com/elixpest/",
    color: "#3b5998",
  },
  {
    icon: "fa-twitter",
    url: "https://twitter.com/elixpest",
    color: "#1da1f2",
  },
  {
    icon: "fa-instagram",
    url: "https://www.instagram.com/elixpest/",
    color: "#c9c5c1",
  },
  {
    icon: "fa-pinterest",
    url: "https://in.pinterest.com/elixpest/",
    color: "#e60023",
  },
  {
    icon: "fa-reddit",
    url: "https://www.reddit.com/user/elixpest",
    color: "#ff4500",
  },
];
export const metadata = pageMetadata({
  title: "Contact Us in Mumbai",
  description:
    "Contact Elix Pest Control in Mumbai — call +91 94246 66660, email info@elixpest.com or send an enquiry for a free pest control quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <JsonLd data={pageSchema("ContactPage", "Contact Elix Pest Control", "/contact")} />
      <PageBanner
        title="Contact Us"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Contact Us",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-7/12 px-4 mb-10 md:mb-0">
              <div className="bg-theme-colored2 p-6 md:p-8">
                <h2
                  className="text-white text-[24px] mb-6"
                  style={{
                    fontFamily: "var(--font-slab), serif",
                    fontWeight: 600,
                  }}
                >
                  Share your query with us.
                </h2>
                <EnquiryForm
                  formType="contact"
                  subjectLabel="Subject"
                  subjectPlaceholder="Please enter your Subject."
                  messagePlaceholder="Please share your query and location."
                  messageRows={4}
                  submitLabel="Send your message"
                />
              </div>
            </div>
            <div className="w-full md:w-5/12 px-4">
              <h2
                className="text-[24px] mb-4"
                style={{
                  fontFamily: "var(--font-slab), serif",
                  fontWeight: 600,
                }}
              >
                Get in touch with us
              </h2>
              <div className="w-12 h-[2px] bg-theme-colored2 mb-6" />
              <ul className="flex flex-wrap gap-2.5 mb-8">
                {socials.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.icon.slice(3)}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm hover:opacity-80 transition-opacity"
                      style={{
                        backgroundColor: item.color,
                      }}
                    >
                      <i className={`fa ${item.icon}`} />
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <i className="fa fa-map-marker text-theme-colored2 text-2xl w-9 flex-shrink-0" />
                  <div>
                    <h3
                      className="text-[16px] mb-1"
                      style={{
                        fontFamily: "var(--font-body), sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Our Office Location
                    </h3>
                    <p className="text-gray-600 text-sm m-0">
                      G-94, Building No 6, Varma Nagar, Andheri East, Mumbai, 400069
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-phone text-theme-colored2 text-2xl w-9 flex-shrink-0" />
                  <div>
                    <h3
                      className="text-[16px] mb-1"
                      style={{
                        fontFamily: "var(--font-body), sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Contact Number
                    </h3>
                    <p className="text-gray-600 text-sm m-0">
                      <a
                        href="tel:+919424666660"
                        className="hover:text-theme-colored2 transition-colors"
                      >
                        +919424666660
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-envelope-o text-theme-colored2 text-2xl w-9 flex-shrink-0" />
                  <div>
                    <h3
                      className="text-[16px] mb-1"
                      style={{
                        fontFamily: "var(--font-body), sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Email Address
                    </h3>
                    <p className="text-sm m-0">
                      <a
                        href="mailto:info@elixpest.com"
                        className="text-theme-colored2 hover:underline"
                      >
                        info@elixpest.com
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-clock-o text-theme-colored2 text-2xl w-9 flex-shrink-0" />
                  <div>
                    <h3
                      className="text-[16px] mb-1"
                      style={{
                        fontFamily: "var(--font-body), sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Opening Hours
                    </h3>
                    <p className="text-gray-600 text-sm m-0">{site.hoursSpoken}, every day</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <PageFaq items={pageFaqs.contact} path="/contact" />
    </div>
  );
}
