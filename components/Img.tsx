import Image from "next/image";
import sizes from "@/lib/image-sizes.json";

const dimensions = sizes as unknown as Record<string, [number, number]>;

type Props = {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  /** Set for images visible as soon as the page opens. */
  priority?: boolean;
  sizes?: string;
};

/** next/image with width and height filled in from lib/image-sizes.json. */
export default function Img({ src, alt, className = "", style, priority, sizes }: Props) {
  const size = dimensions[src];
  if (!size) throw new Error(`No dimensions for ${src}. Run: npm run images`);
  const fluid = /\bw-full\b/.test(className);
  return (
    <Image
      src={src}
      alt={alt}
      width={size[0]}
      height={size[1]}
      className={className}
      style={style}
      sizes={sizes ?? (fluid ? "(min-width: 1170px) 760px, 100vw" : undefined)}
      {...(priority ? { loading: "eager", fetchPriority: "high" } : {})}
    />
  );
}
