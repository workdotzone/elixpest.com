"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";

const slides = [
  {
    image: `/wp-content/themes/elixpest/images/pest-control/banner/commercial-pest-control.jpg`,
    bgPos: "center 30%",
    line1: "Keep Your Commercial",
    line2: "Area",
    line2Colored: "Pest Free",
    desc: "We offer the highest level of pest protection to the pharmaceutical, food industries, warehouse, offices,\nrestaurants, supermarkets, ITes sector, and hospitals, etc.",
    btnLink: "/commercial-pest-control",
  },
  {
    image: `/wp-content/themes/elixpest/images/pest-control/banner/residential-pest-control-banner.jpg`,
    bgPos: "center center",
    line1: "Safe Ways to Control Pests",
    line2: "Around",
    line2Colored: "Your Home!",
    desc: "In our residential pest control services, we offer the highest level of pest protection to the\nrow building, housing society, flats, and bungalow, etc.",
    btnLink: "/residential-pest-control",
  },
  {
    image: `/wp-content/themes/elixpest/images/pest-control/banner/kitchen-bedroom-pest-control.jpg`,
    bgPos: "center 40%",
    line1: "Keep Safe Bedroom / Kitchen From",
    line2: "Dangerous",
    line2Colored: "Pest!",
    desc: "We provide you our best pest control services and professional treatment for residential homes such as\nin Bedroom, Kitchen Room and so on.",
    btnLink: "/residential-pest-control",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section id="home" className="elix-hero relative overflow-hidden bg-black">
      {slides.map((item, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: +(index === active),
            zIndex: +(index === active),
            visibility: index === active ? "visible" : "hidden",
            transitionProperty: "opacity, visibility",
          }}
        >
          <Img
            priority={index === 0}
            sizes="100vw"
            src={item.image}
            alt={item.line1}
            className="w-full h-full object-cover"
            style={{
              objectPosition: item.bgPos,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "rgba(0,0,0,0.35)",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 z-10">
            <p
              className="font-bold uppercase mb-3 text-white"
              style={{
                fontFamily: "var(--font-slab), serif",
                fontSize: "clamp(16px,2.2vw,32px)",
                letterSpacing: "1px",
                lineHeight: 1.6,
                color: "#fff",
              }}
            >
              {item.line1}
            </p>
            <p
              className="font-extrabold uppercase mb-4 text-white"
              style={{
                fontFamily: "var(--font-slab), serif",
                fontSize: "clamp(26px,5vw,60px)",
                lineHeight: 1.15,
                color: "#fff",
              }}
            >
              {item.line2} <span className="text-theme-colored2">{item.line2Colored}</span>
            </p>
            <p
              className="mb-6 leading-relaxed text-[13px] md:text-[15px]"
              style={{
                whiteSpace: "pre-line",
                maxWidth: "800px",
              }}
            >
              {item.desc}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href={item.btnLink}
                className="bg-theme-colored2 text-white font-bold px-6 md:px-8 py-2.5 md:py-3 text-[13px] md:text-sm hover:opacity-90 transition-opacity"
                style={{
                  fontFamily: "var(--font-slab), serif",
                  letterSpacing: "1px",
                }}
              >
                Our Service
              </Link>
              <Link
                href="/booknow"
                className="bg-white text-[#333] font-bold px-6 md:px-8 py-2.5 md:py-3 text-[13px] md:text-sm hover:bg-theme-colored2 hover:text-white transition-colors"
                style={{
                  fontFamily: "var(--font-slab), serif",
                  letterSpacing: "1px",
                }}
              >
                Book Now!
              </Link>
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => setActive((i) => (i === 0 ? slides.length - 1 : i - 1))}
        className="elix-hero-arrow absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 text-white flex items-center justify-center hover:bg-theme-colored2 transition-opacity"
        style={{
          fontSize: "18px",
        }}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => setActive((i) => (i + 1) % slides.length)}
        className="elix-hero-arrow absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 text-white flex items-center justify-center hover:bg-theme-colored2 transition-opacity"
        style={{
          fontSize: "18px",
        }}
      >
        ›
      </button>
    </section>
  );
}
