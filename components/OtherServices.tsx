import Link from "next/link";
import Img from "@/components/Img";

const offers = [
  {
    title: "Elix Bed Bugs Control",
    img: "/wp-content/themes/elixpest/images/pest-control/services/bedbug-pest-control.jpg",
    path: "/bed-bugs-pest-control",
    text: "Bed bugs are parasites that feed on blood on sleepless nights and cause extreme itching. They damage curtains, furniture, beds, and mattresses across commercial premises.",
  },
  {
    title: "Elix Termite Control",
    img: "/wp-content/themes/elixpest/images/pest-control/services/post-pre-termite-control.jpg",
    path: "/termite-pest-control",
    text: "Termites (both pre/post-construction) are known for their destructive effects on wooden products, household furniture, and constructions across commercial places.",
  },
  {
    title: "Elix Rodent Control",
    img: "/wp-content/themes/elixpest/images/pest-control/services/rodent-control-services.jpg",
    path: "/rodent-pest-control",
    text: "Rodents are a dangerous pest at commercial premises. Infamous for carrying serious diseases and contaminating food in the kitchen.",
  },
];

export default function OtherServices() {
  return (
    <section className="py-16 bg-[#fafafa]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-bold uppercase text-2xl md:text-[32px] mb-3">
            Other Pest Control <span className="text-theme-colored2">We Offer!</span>
          </h2>
          <div className="relative w-20 h-[3px] bg-theme-colored2 mx-auto mb-5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
          </div>
          <p className="text-[15px]">We ensure a 100% Eco-friendly pest environment.</p>
        </div>
        <div className="flex flex-wrap -mx-4">
          {offers.map((item) => (
            <div key={item.path} className="w-full md:w-1/3 px-4 mb-8">
              <div className="bg-white border border-gray-200 h-full">
                <Img src={item.img} alt={item.title} className="w-full h-auto" />
                <div className="p-6">
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: "var(--font-slab), serif",
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "#333",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[14px] mb-5 leading-relaxed">{item.text}</p>
                  <Link
                    href={item.path}
                    className="inline-flex items-center gap-2 text-white py-2.5 px-5 text-[13px]"
                    style={{
                      backgroundColor: "#f2184f",
                      fontFamily: "var(--font-slab), serif",
                      fontWeight: 600,
                    }}
                  >
                    Read More<span className="sr-only"> about {item.title}</span>{" "}
                    <i className="fa fa-angle-double-right" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
