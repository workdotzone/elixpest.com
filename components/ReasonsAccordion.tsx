"use client";
import { useState } from "react";

const reasons = [
  {
    q: "Police Verified and Highly Skilled Staff?",
    a: "Our pest professionals are police verified and after that, we join them into our team. Also, our team members have highly experienced and educated people.",
  },
  {
    q: "Eco-friendly Pest Solutions",
    a: "We use government-approved, eco-friendly chemicals, gel and safe spray that are safe for your family, children, and pets.",
  },
  {
    q: "ISO Certifications",
    a: "We're an ISO-certified pest control company and our treatments follow the standard guidelines of the pest management industry.",
  },
  {
    q: "Affordable Price / Friendly Support",
    a: "We provide eco-friendly and safe pest control at an affordable price along with friendly customer support before and after the treatment.",
  },
];

export default function ReasonsAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-2.5">
      {reasons.map((item, index) => (
        <div
          key={index}
          className="relative pl-12 pb-4"
          style={{
            borderLeft: index === reasons.length - 1 ? "none" : "1px dotted #ddd",
            marginLeft: "14px",
          }}
        >
          <button
            type="button"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
            className="text-left w-full flex items-center"
            style={{
              marginLeft: 0,
            }}
          >
            <span
              className="absolute left-0 flex items-center justify-center bg-theme-colored2 text-white"
              style={{
                width: "28px",
                height: "28px",
                marginLeft: "-14px",
                top: 0,
              }}
            >
              <i className={`fa ${open === index ? "fa-minus" : "fa-plus"} text-xs`} />
            </span>
            <span
              className="text-[15px] text-[#333]"
              style={{
                fontFamily: "var(--font-body), sans-serif",
              }}
            >
              {item.q}
            </span>
          </button>
          <div hidden={open !== index} className="pt-4 text-gray-600 text-sm leading-relaxed">
            {item.a}
          </div>
        </div>
      ))}
    </div>
  );
}
