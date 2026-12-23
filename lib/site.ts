/** Business details used across the site, metadata and structured data. */
export const site = {
  url: "https://elixpest.com",
  name: "Elix Pest Control",
  alternateNames: ["Elix Pest", "Elixpest"],
  /** Date of the last site-wide content change; used in the sitemap. Update it when pages change. */
  updated: "2026-12-23",
  telephone: "+91-9424666660",
  phoneDisplay: "+91 94246 66660",
  email: "info@elixpest.com",
  streetAddress: "G-94, Building No 6, Varma Nagar",
  addressLocality: "Andheri East, Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "400069",
  addressCountry: "IN",
  opens: "08:00",
  closes: "22:00",
  hoursDisplay: "8.00 am - 10.00 pm",
  hoursSpoken: "8 am to 10 pm",
  priceRange: "₹600 - ₹6,999",
  logo: "/elixpest-logo.png",
  ogImage: "/wp-content/themes/elixpest/images/pest-control/banner/commercial-pest-control.jpg",
  cities: ["Mumbai", "Thane", "Navi Mumbai", "Pune"],
  sameAs: [
    "https://www.facebook.com/elixpest/",
    "https://twitter.com/elixpest/",
    "https://www.linkedin.com/company/elixpest/",
    "https://www.reddit.com/user/elixpest/",
    "https://in.pinterest.com/elixpest/",
    "https://elixpest.tumblr.com/",
    "https://www.instagram.com/elixpest/",
  ],
};

/** Company figures shown in the "Awesome Works" strips. */
export const stats = [
  { icon: "fa-smile-o", count: "1,101", label: "Happy Clients" },
  { icon: "fa-building", count: "980", label: "Commercial Projects" },
  { icon: "fa-home", count: "912", label: "Residential Projects" },
  { icon: "fa-users", count: "81", label: "Employees" },
];

/**
 * Supabase project that stores enquiries in the `leads` table. The publishable
 * key is designed to be public; access is controlled by row level security.
 */
export const leads = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://gukjheppccmkncnujrqv.supabase.co",
  key:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    "sb_publishable_faBOAP_c74gBK7QGLtgVjw_ideFt06n",
};
