import Link from "next/link";
import { locations } from "@/lib/content";

const services = [
  {
    name: "Commercial Pest Control",
    path: "/commercial-pest-control",
  },
  {
    name: "Residential Pest Control",
    path: "/residential-pest-control",
  },
  {
    name: "Cockroach Pest Control",
    path: "/cockroach-pest-control",
  },
  {
    name: "Mosquito Pest Control",
    path: "/mosquito-pest-control",
  },
  {
    name: "Bed Bugs Pest Control",
    path: "/bed-bugs-pest-control",
  },
  {
    name: "Termite Pest Control",
    path: "/termite-pest-control",
  },
  {
    name: "Wood Borer Pest Control",
    path: "/wood-borer-pest-control",
  },
  {
    name: "Spider Pest Control",
    path: "/spider-pest-control",
  },
  {
    name: "Fly Pest Control",
    path: "/fly-pest-control",
  },
  {
    name: "Lizard Pest Control",
    path: "/lizard-pest-control",
  },
  {
    name: "Rodent Pest Control",
    path: "/rodent-pest-control",
  },
];
export default function LinkCloud() {
  return (
    <div className="mt-10">
      <h3
        className="mb-4"
        style={{
          fontFamily: "var(--font-slab), serif",
          fontSize: "17px",
          fontWeight: 600,
          color: "#333",
        }}
      >
        Our Services to other locations
      </h3>
      <div className="flex flex-wrap gap-1.5 text-xs mb-8">
        {locations.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className="border border-gray-300 px-2.5 py-1 text-gray-600 hover:bg-theme-colored2 hover:border-theme-colored2 hover:text-white transition-colors"
          >
            Pest Control {item.name}
          </Link>
        ))}
      </div>
      <h3
        className="mb-4"
        style={{
          fontFamily: "var(--font-slab), serif",
          fontSize: "17px",
          fontWeight: 600,
          color: "#333",
        }}
      >
        Other Pest Control Services
      </h3>
      <div className="flex flex-wrap gap-1.5 text-xs">
        {services.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className="border border-gray-300 px-2.5 py-1 text-gray-600 hover:bg-theme-colored2 hover:border-theme-colored2 hover:text-white transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
