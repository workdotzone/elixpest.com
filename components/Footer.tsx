import { site } from "@/lib/site";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";
import Img from "@/components/Img";
import { locations } from "@/lib/content";

const socials = [
    {
      icon: "fa-facebook",
      url: "https://www.facebook.com/elixpest/",
    },
    {
      icon: "fa-twitter",
      url: "https://twitter.com/elixpest",
    },
    {
      icon: "fa-instagram",
      url: "https://www.instagram.com/elixpest/",
    },
    {
      icon: "fa-pinterest",
      url: "https://in.pinterest.com/elixpest/",
    },
    {
      icon: "fa-linkedin",
      url: "https://www.linkedin.com/company/elixpest/",
    },
    {
      icon: "fa-reddit",
      url: "https://www.reddit.com/user/elixpest",
    },
  ],
  commercialLinks = [
    {
      name: "Commercial Pest Control",
      path: "/commercial-pest-control",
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
  ],
  residentialLinks = [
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
  ],
  hashtags = [
    "#pestcontrol",
    "#elixpest",
    "#termitecontrol",
    "#staypestfree",
    "#bedbugs",
    "#spiderpest",
    "#pesttreatment",
    "#cockroachpest",
    "#ecofriendlypest",
    "#bestpestcontrol",
    "#pestcontrolservice",
    "#affordablepest",
  ];
export default function Footer() {
  return (
    <footer
      className="relative text-gray-300"
      style={{
        backgroundImage: `url('/wp-content/themes/elixpest/images/bg/bg1.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderTop: "5px solid #f2184f",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(37, 37, 37, 0.93)",
        }}
      />
      <div className="container mx-auto px-4 pt-16 pb-10 relative z-10">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full md:w-1/4 px-4 mb-10 md:mb-0">
            <div className="mb-5">
              <Img
                alt="Pest Control Services"
                src={`/wp-content/themes/elixpest/images/elixpest-logo.png`}
                className="max-w-full h-auto mb-5"
                style={{
                  maxHeight: "46px",
                }}
              />
              <p className="text-xs mb-5 leading-relaxed">
                Elix Pest is a solutions provider of all kinds of your pest problem. We provide
                various pest control solutions near me.
              </p>
              <Link
                href="/about-us"
                className="inline-block border border-gray-600 text-gray-300 text-xs px-2.5 py-1.5 hover:bg-theme-colored2 hover:border-theme-colored2 hover:text-white transition-colors"
              >
                Read More<span className="sr-only"> about Elix Pest</span>
              </Link>
              <p className="mt-5 text-xs leading-relaxed">
                G-94, Building No 6, Varma Nagar, Andheri East, Mumbai, 400069
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center text-xs">
                  <i className="fa fa-phone text-gray-400 mr-2.5 w-4 text-center flex-shrink-0" />
                  <a
                    href="tel:+919424666660"
                    className="hover:text-theme-colored2 transition-colors"
                  >
                    +919424666660
                  </a>
                </li>
                <li className="flex items-center text-xs">
                  <i className="fa fa-envelope-o text-gray-400 mr-2.5 w-4 text-center flex-shrink-0" />
                  <a
                    href="mailto:info@elixpest.com"
                    className="hover:text-theme-colored2 transition-colors"
                  >
                    info@elixpest.com
                  </a>
                </li>
                <li className="flex items-center text-xs">
                  <i className="fa fa-globe text-gray-400 mr-2.5 w-4 text-center flex-shrink-0" />
                  <Link
                    href="/"
                    className="hover:text-theme-colored2 transition-colors"
                  >
                    https://elixpest.com<span className="sr-only"> – Elix Pest Control home page</span>
                  </Link>
                </li>
              </ul>
              <ul className="flex flex-wrap gap-2 mt-5">
                {socials.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.icon.slice(3)}
                      className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-theme-colored2 transition-colors text-white text-sm"
                    >
                      <i className={`fa ${item.icon}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-5">
              <a
                href="https://www.dmca.com/Protection/Status.aspx?ID=bb479f11-f5c8-4ece-b639-6455bf4a53a8"
                target="_blank"
                rel="noreferrer"
                className="inline-block mb-2"
              >
                <img
                  width={150}
                  height={30}
                  loading="lazy"
                  src="https://images.dmca.com/Badges/dmca-badge-w150-5x1-04.png?ID=bb479f11-f5c8-4ece-b639-6455bf4a53a8"
                  alt="DMCA Protection Status"
                  className="h-8"
                />
              </a>
            </div>
            <div>
              <h3
                className="text-white text-base font-semibold mb-4 pb-2.5 border-b border-gray-700 relative"
                style={{
                  borderBottom: "1px solid #444",
                }}
              >
                Trending #Hashtags
                <span className="absolute bottom-[-1px] left-0 w-8 h-[1px] bg-theme-colored2" />
              </h3>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {hashtags.map((item, index) => (
                  <span
                    key={index}
                    className="border border-gray-700 px-2 py-1 hover:bg-theme-colored2 hover:border-theme-colored2 transition-colors text-gray-400 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full md:w-3/4 px-4">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full sm:w-1/2 md:w-5/12 px-4 mb-8">
                <h3
                  className="text-white text-base font-semibold mb-5 pb-2.5 relative"
                  style={{
                    borderBottom: "1px solid #444",
                  }}
                >
                  {"Our Pest Solutions for Commercial & Residential Area"}
                  <span className="absolute bottom-[-1px] left-0 w-8 h-[1px] bg-theme-colored2" />
                </h3>
                <div className="flex flex-wrap -mx-2.5">
                  <div className="w-1/2 px-2.5">
                    <ul className="space-y-2.5">
                      {commercialLinks.map((item, index) => (
                        <li key={index}>
                          <Link
                            href={item.path}
                            className="text-[13px] text-gray-400 hover:text-theme-colored2 transition-colors block"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-1/2 px-2.5">
                    <ul className="space-y-2.5">
                      {residentialLinks.map((item, index) => (
                        <li key={index}>
                          <Link
                            href={item.path}
                            className="text-[13px] text-gray-400 hover:text-theme-colored2 transition-colors block"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="w-full sm:w-1/2 md:w-7/12 px-4 mb-8">
                <div className="flex flex-wrap -mx-2.5">
                  <div className="w-full sm:w-1/2 px-2.5 mb-6">
                    <h3
                      className="text-white text-base font-semibold mb-5 pb-2.5 relative"
                      style={{
                        borderBottom: "1px solid #444",
                      }}
                    >
                      Opening Hours
                      <span className="absolute bottom-[-1px] left-0 w-8 h-[1px] bg-theme-colored2" />
                    </h3>
                    <ul className="space-y-3 text-xs border-b border-gray-700 pb-4 mb-4">
                      {[
                        {
                          day: "Mon - Tue :",
                          time: site.hoursDisplay,
                        },
                        {
                          day: "Wed - Thu :",
                          time: site.hoursDisplay,
                        },
                        {
                          day: "Fri - Sat :",
                          time: site.hoursDisplay,
                        },
                        {
                          day: "Sun :",
                          time: null,
                        },
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="flex justify-between items-center border-b border-gray-800 pb-2 border-dashed last:border-0"
                        >
                          <span className="text-gray-400">{item.day}</span>
                          {item.time ? (
                            <span className="text-gray-300">{item.time}</span>
                          ) : (
                            <span className="bg-theme-colored2 text-white px-2.5 py-0.5 rounded text-xs">
                              Open
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-full sm:w-1/2 px-2.5 mb-6">
                    <h3
                      className="text-white text-base font-semibold mb-5 pb-2.5 relative"
                      style={{
                        borderBottom: "1px solid #444",
                      }}
                    >
                      Certifications
                      <span className="absolute bottom-[-1px] left-0 w-8 h-[1px] bg-theme-colored2" />
                    </h3>
                    <ul className="space-y-4">
                      <li className="flex justify-between items-center border-b border-gray-800 pb-4 border-dashed">
                        <Img
                          src={`/wp-content/themes/elixpest/images/certificates/bayerh.png`}
                          alt="Bayer Network"
                          className="h-9 object-contain"
                        />
                        <Img
                          src={`/wp-content/themes/elixpest/images/certificates/pcai.png`}
                          alt="PCAI"
                          className="h-9 object-contain"
                        />
                      </li>
                      <li className="flex justify-between items-center">
                        <Img
                          src={`/wp-content/themes/elixpest/images/certificates/pmpwam.png`}
                          alt="PMPWAM"
                          className="h-9 object-contain"
                        />
                        <Img
                          src={`/wp-content/themes/elixpest/images/certificates/mcgm.png`}
                          alt="MCGM"
                          className="h-9 object-contain"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 mt-2">
              <h3
                className="text-white text-base font-semibold mb-5 pb-2.5 relative"
                style={{
                  borderBottom: "1px solid #444",
                }}
              >
                Our Services to other locations
                <span className="absolute bottom-[-1px] left-0 w-8 h-[1px] bg-theme-colored2" />
              </h3>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {locations.map((item, index) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="border border-gray-700 px-2.5 py-1 hover:bg-theme-colored2 hover:border-theme-colored2 transition-colors text-gray-400 hover:text-white"
                  >
                    Pest Control {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="relative z-10"
        style={{
          backgroundColor: "#253039",
        }}
      >
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-wrap justify-between items-center">
            <div className="w-full md:w-1/2 text-center md:text-left mb-3 md:mb-0">
              <p className="text-xs text-gray-400 m-0">
                Copyrights © 2026-27 | Elix Pest. All Rights Reserved!
              </p>
            </div>
            <div className="w-full md:w-1/2 text-center md:text-right">
              <ul className="inline-flex gap-3 text-xs text-gray-400">
                <li>
                  <Link href="/faq" className="hover:text-theme-colored2 transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>|</li>
                <li>
                  <Link href="/sitemap" className="hover:text-theme-colored2 transition-colors">
                    SiteMap
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <BackToTop />
      </div>
    </footer>
  );
}
