const reviews = [
  {
    text: "I am very satisfied with the service as I havent faced any cockroach problem after the pest control service by Elix Pest.",
    name: "B D SHUKLA",
    company: "Builders & Development",
  },
  {
    text: "I have had a major cockroach problem and used to use other company that couldn't get rid of problems. So I finally called Elix Pest Control team, they came here and get rid the cockroach from my home. I recomended them to other.",
    name: "VIVEKANAND RAY",
    company: "L&T Infrastructure ltd.",
  },
  {
    text: "Elix Pest has been servicing my restaurant for over a year now. They have always been prompt and dependable. I am very thankful for their excellent pest control operators and its commitment.",
    name: "MR. VIJAY NAIK",
    company: "Hotel Wine & Dine.",
  },
  {
    text: "The pest control person came at the time appointed. He was very professional, kind, and friendly. He did a great job to get rid of bed bug at my house. I would appreciate the way he did the work. Thank you, guys.",
    name: "SUNIL SHARMA",
    company: "Hotel Vihang Inn.",
  },
  {
    text: "Elix Pest responded quickly to my concerns. The pest control operators were very polite, efficient and prompt they got right to work and solved my rodent problem. I recommend them to others and would use them again in the future.",
    name: "R C MAURYA",
    company: "Ultra Tech Cement ltd.",
  },
];
export default function ClientReviews() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-bold uppercase text-2xl md:text-[32px] mb-3">
            Our Client's <span className="text-theme-colored2">Say</span>
          </h2>
          <div className="relative w-20 h-[3px] bg-theme-colored2 mx-auto mb-5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
          </div>
          <p className="max-w-3xl mx-auto text-[15px]">
            Clients are talking about our work quality, On-time delivery, and behavior of our highly
            trained professionals team.
          </p>
        </div>
        <div className="flex flex-wrap -mx-4">
          {reviews.map((item, index) => (
            <div key={index} className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
              <div className="border border-gray-200 p-6 h-full bg-[#fafafa]">
                <i className="fa fa-quote-left text-theme-colored2 text-2xl mb-4 block" />
                <p className="text-[14px] mb-5 leading-relaxed">{item.text}</p>
                <h3 className="text-[15px] font-semibold uppercase mb-1">{item.name}</h3>
                <span className="text-theme-colored2 text-[13px]">{item.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
