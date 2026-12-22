import { stats } from "@/lib/site";

export default function Stats() {
  return (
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
          <div className="relative w-20 h-[3px] bg-theme-colored2 mx-auto mb-5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
          </div>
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
  );
}
