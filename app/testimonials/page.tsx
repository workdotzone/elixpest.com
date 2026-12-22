import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";

const testimonials = [
  {
    text: "The pest control person came at the time appointed. He was very professional, kind, and friendly. He did a great job to get rid of bed bug at my house. I would appreciate the way he did the work. Thank you, guys.",
    author: "Sunil Sharma",
    title: "Hotel Vihang Inn.",
  },
  {
    text: "Elix Pest responded quickly to my concerns. The pest control operators were very polite, efficient and prompt they got right to work and solved my rodent problem. I recommend them to others and would use them again in the future.",
    author: "R C Maurya",
    title: "Ultra Tech Cement ltd.",
  },
  {
    text: "I am very satisfied with the service as I havent faced any cockroach problem after the pest control service by Elix Pest.",
    author: "B D Shukla",
    title: "Builders & Development",
  },
  {
    text: "I have had a major cockroach problem and used to use other company that couldn't get rid of problems. So I finally called Elix Pest Control team, they came here and get rid the cockroach from my home. I recomended them to other.",
    author: "Shushma",
    title: "HouseWife",
  },
  {
    text: "⭐⭐⭐⭐⭐ I contacted Elix Pest Control for a cockroach infestation, and their service was outstanding. The team was knowledgeable, courteous, and highly efficient. Within days, the problem was under control. I would definitely recommend them to friends and family.",
    author: "Aashu Goregaon",
    title: "",
  },
  {
    text: "⭐⭐⭐⭐⭐ Reliable, affordable, and highly effective. Elix Pest Control delivered exactly what they promised. The team was well-trained, punctual, and focused on solving the issue completely.",
    author: "Ankita Bandra",
    title: "",
  },
];
export const metadata = pageMetadata({
  title: "Customer Reviews & Testimonials",
  description:
    "Read what Mumbai homeowners and businesses say about Elix Pest Control’s pest treatments, punctuality and after-service support.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <div>
      <PageBanner
        title="Testimonials"
        crumbs={[
          {
            label: "Home",
            to: "/",
          },
          {
            label: "Testimonials",
          },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Our <span className="text-theme-colored2">Client's</span> Say
            </h2>
            <div
              className="w-20 mx-auto mb-5"
              style={{
                borderTop: "2px solid #f2184f",
                borderBottom: "2px solid #f2184f",
                height: "6px",
              }}
            />
            <p className="text-gray-600 text-sm">
              Clients are talking about our work quality, On-time delivery, and behavior of our
              highly trained professionals team.
            </p>
          </div>
          <div className="flex flex-wrap -mx-4">
            {testimonials.map((item, index) => (
              <div key={index} className="w-full md:w-1/2 px-4 mb-6">
                <div className="bg-white border border-gray-200 p-8 relative h-full flex flex-col justify-between hover:border-theme-colored2 transition-colors">
                  <div className="absolute top-4 left-4 text-theme-colored2/20 text-6xl font-serif leading-none select-none">
                    "
                  </div>
                  <div className="mb-6 text-gray-600 text-sm leading-relaxed relative z-10">
                    <p className="italic">{item.text}</p>
                  </div>
                  <div className="flex justify-end items-center border-t border-gray-100 pt-4">
                    <div className="text-right">
                      <p className="font-semibold text-base text-[#252525]">{item.author}</p>
                      {item.title && <p className="text-theme-colored2 text-sm">{item.title}</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-theme-colored2">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-wrap items-center justify-between">
            <div className="w-full md:w-3/4 text-center md:text-left mb-3 md:mb-0">
              <span className="text-white font-semibold text-xl md:text-2xl">
                100% Secure, Safety and Eco-Friendly Pest Solutions
              </span>
            </div>
            <div className="w-full md:w-1/4 text-center md:text-right">
              <Link
                href="/booknow"
                className="inline-block bg-[#252525] text-white font-semibold py-3 px-6 hover:bg-black transition-colors"
              >
                Book Now! <span className="ml-2">»</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
