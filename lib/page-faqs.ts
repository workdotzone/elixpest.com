import type { Faq } from "./content";
import { site } from "./site";

const areas = `${site.cities.slice(0, -1).join(", ")} and ${site.cities.at(-1)}`;

/** Questions shown on the fixed pages. */
export const pageFaqs: Record<"contact" | "booknow" | "locations" | "services", Faq[]> = {
  contact: [
    {
      q: "What is the Elix Pest Control phone number?",
      a: `Call ${site.phoneDisplay} for bookings, prices and questions. You can also email ${site.email} or use the form on this page.`,
    },
    {
      q: "What time does Elix Pest Control open and close?",
      a: `We are open from ${site.hoursSpoken}, every day of the week.`,
    },
    {
      q: "Where is Elix Pest Control located?",
      a: `Our office is at ${site.streetAddress}, ${site.addressLocality} ${site.postalCode}. Our technicians travel to homes and businesses across ${areas}.`,
    },
    {
      q: "Is the pest inspection free?",
      a: "Yes. We inspect at no cost and confirm the price before any work starts.",
    },
  ],
  booknow: [
    {
      q: "How do I book pest control in Mumbai?",
      a: `Fill in the form on this page or call ${site.phoneDisplay} between ${site.hoursSpoken}. We call you back to confirm the visit.`,
    },
    {
      q: "What should I mention when booking?",
      a: "Tell us which pest you have seen, the size of the home or premises, your area, and whether there are babies, pets or anyone with asthma at home. This helps the technician bring the right products.",
    },
    {
      q: "How much will the treatment cost?",
      a: "Basic treatments usually range from Rs. 600 to Rs. 1,400. The final price depends on the pest, the size of the property and how heavy the infestation is, and we confirm it before starting.",
    },
    {
      q: "Do I need to clean the house before the visit?",
      a: "No deep cleaning is needed. Keep food and utensils covered and clear the space under the sink so the technician can reach the corners where pests hide.",
    },
  ],
  locations: [
    {
      q: "Which areas does Elix Pest Control cover?",
      a: `We cover ${areas}, including the western, central and harbour suburbs. Choose your area on this page to see the localities we visit there.`,
    },
    {
      q: "How do I find pest control near me in Mumbai?",
      a: `Pick your suburb from the list on this page, or call ${site.phoneDisplay} and tell us your area. We will confirm whether a technician can visit you.`,
    },
    {
      q: "What if my area is not on the list?",
      a: "Call us anyway. The list shows our main areas, and a nearby locality is often covered by the same team.",
    },
  ],
  services: [
    {
      q: "Which pests does Elix Pest Control treat?",
      a: "We treat cockroaches, bed bugs, termites, mosquitoes, rats and other rodents, flies, wood borers, lizards and spiders, in homes and in commercial premises.",
    },
    {
      q: "Which pest control treatment do I need?",
      a: "It depends on the pest. Cockroaches are treated with gel, termites by drilling and injection, rats with traps and bait stations, and bed bugs over two visits. If you are not sure what you have, a free inspection will identify it.",
    },
    {
      q: "Do you offer annual pest control contracts?",
      a: "Yes. We offer one-time treatments and annual plans for homes, housing societies and businesses.",
    },
  ],
};
