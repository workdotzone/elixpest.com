import Link from "next/link";

export default function BookingCallout() {
  return (
    <div
      className="my-10 p-6 md:p-8"
      style={{
        backgroundColor: "#f2184f",
      }}
    >
      <h3
        className="text-white mb-5"
        style={{
          fontFamily: "var(--font-slab), serif",
          fontSize: "24px",
          fontWeight: 600,
        }}
      >
        Book Your Time Now!
      </h3>
      <p className="text-white/90 text-[14px] mb-5">
        Send us your requirement by submitting the form. Our contact person will get in touch with
        you soon.
      </p>
      <Link
        href="/booknow"
        className="inline-flex items-center gap-2 text-white py-3 px-6 text-[14px]"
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
  );
}
