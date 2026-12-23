import { stats } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import ReasonsAccordion from "@/components/ReasonsAccordion";
import Link from "next/link";
import Img from "@/components/Img";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import Divider from "@/components/Divider";

export const metadata = pageMetadata({
  title: "About Us – Pest Control Company in Mumbai",
  description:
    "Elix Pest Control is a Mumbai pest control company with trained, police-verified technicians and eco-friendly, family-safe treatment methods.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={pageSchema("AboutPage", "About Elix Pest Control", "/about-us")} />
      <PageBanner
        title="Pest Control Services Company"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "About Us",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-1/2 px-4 mb-10 md:mb-0">
              <h2 className="text-2xl md:text-[32px] font-bold mt-0 mb-5">
                Pest Control Services Company <span className="text-theme-colored2">Mumbai</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                <Link href="/" className="text-theme-colored2 hover:underline">
                  Elix Pest
                </Link>{" "}
                is a leading pest control company across Mumbai. We're a team of experienced
                professionals, police verified, and intensively trained members in-house. We use
                high-quality and government-approved chemicals and eco-friendly gel and safe spray.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                We're playing a vital role in the{" "}
                <Link href="/" className="text-theme-colored2 hover:underline">
                  pest control
                </Link>{" "}
                industry across Mumbai, Maharashtra, and other locations such as Navi Mumbai, Thane,
                Pune, India. We're an ISO-certified company, our professional's pest technicians are
                verified by Government (Police Verified), highly qualified, intensively trained
                team, and provide eco-friendly and safe pest control at an affordable price.
                Customers are happy with our{" "}
                <Link href="/services" className="text-theme-colored2 hover:underline">
                  pest services
                </Link>
                , commitments, working process, and behavior of our professional pest control team.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                We're partnering with prominent pest control companies across Mumbai such as
                Pepcopp.co.in and other reputed pest control companies to do the best pest services
                to our clients.
              </p>
              <div className="flex flex-wrap -mx-4">
                <div className="w-full md:w-1/2 px-4 mb-5 md:mb-0">
                  <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                  <p className="text-gray-600 text-sm">
                    To provide the best pest-free environment at your places at an affordable price.
                  </p>
                </div>
                <div className="w-full md:w-1/2 px-4">
                  <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                  <p className="text-gray-600 text-sm">
                    To become a well-known leader in the pest management industry across the
                    country.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 px-4">
              <h2 className="text-2xl md:text-[32px] font-bold mt-0 mb-5">
                Why Choose <span className="text-theme-colored2">Elix Pest Control</span>
              </h2>
              <ReasonsAccordion />
            </div>
          </div>
        </div>
      </section>
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
      <section
        className="relative py-20"
        style={{
          backgroundImage: `url('/wp-content/themes/elixpest/images/bg/bg1.jpg')`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(45, 53, 74, 0.94)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl md:text-[32px] font-bold mb-4">
              See Our Awesome Works
            </h2>
            <Divider className="mx-auto mb-5" />
            <p className="text-gray-200 text-sm max-w-2xl mx-auto">
              As a leading pest control treatment provider across Mumbai, India - Elix Pest, offers
              pest treatment for both commercial and residential areas.
            </p>
          </div>
          <div className="flex flex-wrap text-center">
            {stats.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
                <div className="text-white">
                  <i className={`fa ${item.icon} text-4xl mb-5 block`} />
                  <p className="text-5xl font-semibold mb-4 leading-none">{item.count}</p>
                  <p className="uppercase font-semibold text-sm tracking-widest">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Our <span className="text-theme-colored2">Certifications</span>
            </h2>
            <Divider className="mx-auto mb-5" />
            <p className="text-gray-600 text-sm">
              Elix Pest is a certified and ISO-approved pest control company in Mumbai.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-10">
            {[
              {
                img: "bayerh.png",
                alt: "Bayer Network",
              },
              {
                img: "pcai.png",
                alt: "PCAI",
              },
              {
                img: "pmpwam.png",
                alt: "PMPWAM",
              },
              {
                img: "mcgm.png",
                alt: "MCGM",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-center">
                <Img
                  src={`/wp-content/themes/elixpest/images/certificates/${item.img}`}
                  alt={item.alt}
                  className="h-16 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Meet Our <span className="text-theme-colored2">Expert Team</span>
            </h2>
            <Divider className="mx-auto mb-5" />
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Our team of pest control experts is police verified, intensively trained, and
              experienced in handling all types of pest infestations.
            </p>
          </div>
          <div className="flex flex-wrap justify-center -mx-4">
            {[
              {
                name: "Rahul Kumar",
                role: "Senior Pest Technician",
              },
              {
                name: "Amit Singh",
                role: "Commercial Pest Specialist",
              },
              {
                name: "Priya Patel",
                role: "Customer Relations Manager",
              },
              {
                name: "Suresh Verma",
                role: "Termite Control Expert",
              },
            ].map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8">
                <div className="text-center group">
                  <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden border-4 border-gray-100 group-hover:border-theme-colored2 transition-colors">
                    <div className="w-full h-full flex items-center justify-center bg-gray-300">
                      <i className="fa fa-user text-5xl text-gray-400" />
                    </div>
                  </div>
                  <h3 className="font-bold text-base text-[#252525] mb-1">{item.name}</h3>
                  <p className="text-theme-colored2 text-sm">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
