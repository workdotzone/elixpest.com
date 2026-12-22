import type { ReactNode } from "react";
import Link from "next/link";
import BookingCallout from "@/components/BookingCallout";
import Img from "@/components/Img";
import type { Block } from "@/lib/content";

const slab = { fontFamily: "var(--font-slab), serif", fontWeight: 600, color: "#333" };

/** Turns the first occurrence of each link's text into an internal link. */
function withLinks(text = "", links: Block["links"] = []): ReactNode {
  let parts: ReactNode[] = [text];
  links.forEach((link, i) => {
    parts = parts.flatMap((part): ReactNode[] => {
      if (typeof part !== "string") return [part];
      const at = part.indexOf(link.text);
      if (at === -1) return [part];
      return [
        part.slice(0, at),
        <Link key={`link-${i}`} href={link.to} className="text-theme-colored2 underline">
          {link.text}
        </Link>,
        part.slice(at + link.text.length),
      ];
    });
  });
  return parts;
}

function renderBlock(block: Block, key: number): ReactNode {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={key} className="mt-10 mb-4 uppercase" style={{ ...slab, fontSize: "24px" }}>
          {block.text}
        </h2>
      );
    case "h3":
      if (block.text?.trim().toLowerCase() === "book your time now!")
        return <BookingCallout key={key} />;
      return (
        <h3 key={key} className="mt-8 mb-3" style={{ ...slab, fontSize: "19px" }}>
          {block.text}
        </h3>
      );
    case "h4":
      return (
        <h4 key={key} className="mt-6 mb-3" style={{ ...slab, fontSize: "16px" }}>
          {block.text}
        </h4>
      );
    case "p":
      return (
        <p key={key} className="mb-5 text-[15px] leading-[1.8]">
          {withLinks(block.text, block.links)}
        </p>
      );
    case "ul":
      return (
        <ul key={key} className="mb-6 space-y-2">
          {block.items?.map((item, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-[1.8]">
              <i className="fa fa-check text-theme-colored2 mt-[6px] flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

/** Renders page content from JSON. Consecutive images become a grid. */
export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  const output: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].type !== "img") {
      output.push(renderBlock(blocks[i], i));
      continue;
    }
    const images: Block[] = [];
    while (blocks[i]?.type === "img") images.push(blocks[i++]);
    i--;
    output.push(
      images.length === 1 ? (
        <Img
          key={i}
          src={images[0].src!}
          alt={images[0].alt ?? ""}
          className="w-full h-auto my-6"
        />
      ) : (
        <div key={i} className="flex flex-wrap -mx-2 my-6">
          {images.map((image, n) => (
            <div key={n} className="w-1/2 sm:w-1/3 lg:w-1/4 px-2 mb-4">
              <Img
                src={image.src!}
                alt={image.alt ?? ""}
                className="w-full h-auto"
                sizes="(min-width: 1024px) 190px, 50vw"
              />
            </div>
          ))}
        </div>
      ),
    );
  }
  return <div>{output}</div>;
}
