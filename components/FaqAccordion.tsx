"use client";
import { useState } from "react";
import type { Faq } from "@/lib/content";

/** Answers stay in the HTML when collapsed so search engines can read them. */
export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-3xl mx-auto space-y-2.5">
      {items.map((item, index) => (
        <div key={index} className="bg-white border border-gray-200">
          <button
            type="button"
            aria-expanded={open === index}
            className="w-full text-left px-5 py-4 font-semibold text-base text-[#252525] focus:outline-none focus-visible:ring-2 flex justify-between items-center hover:text-theme-colored2 transition-colors"
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            <span>{item.q}</span>
            <span className="text-theme-colored2 border border-theme-colored2 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 ml-4">
              {open === index ? "−" : "+"}
            </span>
          </button>
          <div
            hidden={open !== index}
            className="px-5 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 text-sm"
          >
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
