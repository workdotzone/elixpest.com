import Link from "next/link";
import type { Faq } from "@/lib/content";
import { site } from "@/lib/site";

const slab = { fontFamily: "var(--font-slab), serif", fontWeight: 600, color: "#333" };

/** A short direct answer and the key facts, for readers, voice assistants and AI answers. */
export default function QuickAnswer({
  answer,
  facts = [],
}: {
  answer: Faq;
  facts?: { label: string; value: string }[];
}) {
  const rows = [...facts, { label: "Open", value: `${site.hoursSpoken}, every day` }];
  return (
    <section className="border border-gray-200 border-l-4 border-l-theme-colored2 p-5 md:p-6 mb-10">
      <h2 className="mt-0 mb-3" style={{ ...slab, fontSize: "20px" }}>
        {answer.q}
      </h2>
      <p className="mb-4 text-[15px] leading-[1.8]">{answer.a}</p>
      <dl className="m-0 text-[14px] leading-[1.7]">
        {rows.map((row) => (
          <div key={row.label} className="sm:flex mb-2">
            <dt className="font-semibold text-[#333] sm:w-32 flex-shrink-0">{row.label}</dt>
            <dd className="m-0">{row.value}</dd>
          </div>
        ))}
        <div className="sm:flex">
          <dt className="font-semibold text-[#333] sm:w-32 flex-shrink-0">Book</dt>
          <dd className="m-0">
            Call{" "}
            <a href={`tel:${site.telephone.replace(/-/g, "")}`} className="text-theme-colored2 underline">
              {site.phoneDisplay}
            </a>{" "}
            or{" "}
            <Link href="/booknow" className="text-theme-colored2 underline">
              book online
            </Link>
          </dd>
        </div>
      </dl>
    </section>
  );
}
