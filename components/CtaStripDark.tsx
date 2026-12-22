import Link from "next/link";

export default function CtaStripDark() {
  return (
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
              className="inline-block bg-[#252525] text-white text-base font-semibold py-3 px-6 hover:bg-black transition-colors duration-300"
            >
              Book Now! <span className="ml-2">»</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
