import { stats } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import PageBanner from "@/components/PageBanner";
import CtaStrip from "@/components/CtaStrip";
import Divider from "@/components/Divider";
import Img from "@/components/Img";
const clients = [
    {
      img: "birla.jpg",
      alt: "Aditya Birla UltraTech",
    },
    {
      img: "dgs.jpg",
      alt: "DGS Builders & Developers",
    },
    {
      img: "gd.jpg",
      alt: "GD",
    },
    {
      img: "phoenix.jpg",
      alt: "Phoenix Hospital",
    },
    {
      img: "shyam.jpg",
      alt: "Shyam Dairy Products",
    },
    {
      img: "sonata.jpg",
      alt: "Sonata Finance",
    },
    {
      img: "shapoorjipallonji.jpg",
      alt: "Shapoorji Pallonji",
    },
    {
      img: "gjepc.jpg",
      alt: "GJEPC India",
    },
  ];
export const metadata = pageMetadata({
  title: "Our Clients – Commercial & Residential",
  description:
    "See the residential societies, offices, hotels and industrial clients across Mumbai that trust Elix Pest Control for regular pest management.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <div>
      <PageBanner
        title="Our Clients"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Clients",
          },
        ]}
      />
      <section className="py-16 md:py-20 bg-[#fafafa]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-bold uppercase text-2xl md:text-[32px] mb-4">
              Our Trusted Pest Control <span className="text-theme-colored2">Clients</span>
            </h2>
            <Divider className="mx-auto" />
          </div>
          <div className="flex flex-wrap -mx-4">
            {clients.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8">
                <div className="relative group overflow-hidden">
                  <Img
                    src={`/wp-content/themes/elixpest/images/clients/${item.img}`}
                    alt={item.alt}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute -bottom-3 left-0 w-8 h-8 rounded-full bg-theme-colored2 text-white flex items-center justify-center text-xs">
                    <i className="fa fa-picture-o" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaStrip text="100% Secure, Safety and Eco-Friendly Pest Control Service" />
      <section
        className="py-16 md:py-20"
        style={{
          backgroundColor: "#2d354a",
        }}
      >
        <div className="container mx-auto px-4">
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
    </div>
  );
}
