import Link from "next/link";

export default function CtaStrip({
  text = "100% Secure, Safety and Eco-Friendly Pest Control Solutions",
}: {
  text?: string;
}) {
  return (
    <section className="bg-theme-colored2">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="w-full md:w-3/4 text-center md:text-left">
            <span
              className="text-white"
              style={{
                fontFamily: "var(--font-slab), serif",
                fontSize: "clamp(18px,2vw,26px)",
                fontWeight: 600,
              }}
            >
              {text}
            </span>
          </div>
          <div className="w-full md:w-auto text-center md:text-right">
            <Link
              href="/booknow"
              className="inline-flex items-center gap-2 text-white py-3 px-6 text-[14px] hover:opacity-90 transition-opacity"
              style={{
                backgroundColor: "#202c45",
                fontFamily: "var(--font-slab), serif",
                fontWeight: 600,
                borderRadius: "3px",
              }}
            >
              Book Now! <i className="fa fa-angle-double-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
