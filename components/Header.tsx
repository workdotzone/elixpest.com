"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Img from "@/components/Img";
export default function Header() {
  let [scrolled, setScrolled] = useState(false),
    [menuOpen, setMenuOpen] = useState(false),
    [openSection, setOpenSection] = useState<"" | "services" | "locations">(""),
    pathname = usePathname();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setMenuOpen(false);
    setOpenSection("");
  }, [pathname]);
  let serviceColumns = [
      [
        {
          name: "Commercial Pest Control",
          icon: "commercial.png",
          path: "/commercial-pest-control",
        },
        {
          name: "Cockroach Pest Control",
          icon: "cockroach.png",
          path: "/cockroach-pest-control",
        },
        {
          name: "Post-Termite Pest Control",
          icon: "termite.png",
          path: "/termite-pest-control",
        },
      ],
      [
        {
          name: "Residential Pest Control",
          icon: "residential.png",
          path: "/residential-pest-control",
        },
        {
          name: "Mosquito Pest Control",
          icon: "mosquito.png",
          path: "/mosquito-pest-control",
        },
        {
          name: "Fly Pest Control",
          icon: "fly.png",
          path: "/fly-pest-control",
        },
      ],
      [
        {
          name: "Bed Bugs Pest Control",
          icon: "bedbug.png",
          path: "/bed-bugs-pest-control",
        },
        {
          name: "Wood Borer Pest Control",
          icon: "woodborer.png",
          path: "/wood-borer-pest-control",
        },
        {
          name: "Lizard Pest Control",
          icon: "lizard.png",
          path: "/lizard-pest-control",
        },
      ],
      [
        {
          name: "Pre-Termite Pest Control",
          icon: "termite.png",
          path: "/termite-pest-control",
        },
        {
          name: "Spider Pest Control",
          icon: "spider.png",
          path: "/spider-pest-control",
        },
        {
          name: "Rodent Pest Control",
          icon: "rodent.png",
          path: "/rodent-pest-control",
        },
      ],
    ],
    locationColumns = [
      ["Virar", "Nalasopara", "Naigaon", "Vasai", "Bhayandar", "Mira Road", "Dahisar", "Powai", "Lokhandwala"],
      ["Borivali", "Kandivali", "Malad", "Goregaon", "Jogeshwari", "Andheri", "Vile Parle", "Sakinaka", "Colaba"],
      ["Juhu", "Santacruz", "Khar", "Bandra", "Mahim", "Matunga", "Dadar", "Parel", "Wadala"],
      ["Thane", "Kurla", "Chembur", "Mulund", "Bhandup", "Kalyan", "Vashi", "Dharavi", "Govandi"],
    ],
    slugify = (e: string) => e.toLowerCase().replace(/\s+/g, "-"),
    socials = [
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
      {
        icon: "fa-tumblr",
        url: "https://elixpest.tumblr.com/",
      },
      {
        icon: "fa-forumbee",
        url: "https://profile.typepad.com/elixpest",
      },
    ],
    linkColor = scrolled ? "#fff" : "#333",
    brand = "#f2184f",
    hoverColor = "#f2184f",
    isActive = (e: string) => (e === "/" ? pathname === "/" : pathname.startsWith(e));
  return (
    <header
      id="header"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 99999,
      }}
    >
      <div
        style={{
          backgroundColor: "#f2184f",
          display: menuOpen ? "none" : "block",
        }}
      >
        <div className="container mx-auto px-4">
          <div
            className="flex items-center justify-between"
            style={{
              minHeight: "48px",
            }}
          >
            <div className="hidden md:block">
              <ul
                className="flex m-0 p-0"
                style={{
                  listStyle: "none",
                }}
              >
                <li
                  style={{
                    margin: 0,
                    padding: "0 10px",
                  }}
                >
                  <a
                    href="tel:+919424666660"
                    style={{
                      color: "#fff",
                      fontSize: "13px",
                      textDecoration: "none",
                    }}
                  >
                    <i
                      className="fa fa-phone"
                      style={{
                        color: "#fff",
                        marginRight: "4px",
                      }}
                    />
                    +91-9424666660
                  </a>
                </li>
                <li
                  style={{
                    margin: 0,
                    padding: "0 10px",
                  }}
                >
                  <a
                    href="mailto:info@elixpest.com"
                    style={{
                      color: "#fff",
                      fontSize: "13px",
                      textDecoration: "none",
                    }}
                  >
                    <i
                      className="fa fa-envelope-o"
                      style={{
                        color: "#fff",
                        marginRight: "5px",
                      }}
                    />
                    info@elixpest.com
                  </a>
                </li>
              </ul>
            </div>
            <div
              className="md:hidden text-center w-full"
              style={{
                padding: "6px 0",
              }}
            >
              <div>
                <a
                  href="tel:+919424666660"
                  style={{
                    color: "#fff",
                    fontSize: "13px",
                    textDecoration: "none",
                  }}
                >
                  <i className="fa fa-phone mr-1" /> +91-9424666660
                </a>
                <span
                  style={{
                    display: "inline-block",
                    width: "14px",
                  }}
                />
                <a
                  href="mailto:info@elixpest.com"
                  style={{
                    color: "#fff",
                    fontSize: "13px",
                    textDecoration: "none",
                  }}
                >
                  <i className="fa fa-envelope-o mr-1" /> info@elixpest.com
                </a>
              </div>
              <ul
                className="flex justify-center m-0 p-0"
                style={{
                  listStyle: "none",
                  gap: "18px",
                  marginTop: "6px",
                }}
              >
                {socials.map((item, index) => (
                  <li
                    key={index}
                    style={{
                      margin: 0,
                    }}
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.icon.slice(3)}
                      style={{
                        color: "#fff",
                        fontSize: "13px",
                      }}
                    >
                      <i className={`fa ${item.icon}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="hidden md:flex items-center"
              style={{
                marginTop: "5px",
                marginBottom: "5px",
              }}
            >
              <ul
                className="flex m-0 p-0"
                style={{
                  listStyle: "none",
                  gap: "12px",
                }}
              >
                {socials.map((item, index) => (
                  <li
                    key={index}
                    style={{
                      margin: 0,
                    }}
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.icon.slice(3)}
                      style={{
                        color: "#fff",
                        fontSize: "13px",
                      }}
                    >
                      <i className={`fa ${item.icon}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div
        className={scrolled ? "elix-nav elix-nav-scrolled" : "elix-nav"}
        style={{
          boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.3)" : "none",
          transition: "background-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              style={{
                display: "block",
                flexShrink: 0,
              }}
            >
              {scrolled ? (
                <Img
                  className="elix-logo elix-logo-scrolled"
                  src="/wp-content/themes/elixpest/images/elixpest.png"
                  alt="Pest Control Services"
                />
              ) : (
                <Img
                  className="elix-logo"
                  src="/wp-content/themes/elixpest/images/elixpest-logo.png"
                  alt="Pest Control Company"
                />
              )}
            </Link>
            <button
              type="button"
              aria-expanded={menuOpen}
              className="lg:hidden relative z-50"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "22px",
                color: "#fff",
                padding: "8px",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <i className={`fa ${menuOpen ? "fa-times" : "fa-bars"}`} />
            </button>
            <nav className="hidden lg:block">
              <ul
                className="flex items-center gap-0 xl:gap-1 m-0 p-0"
                style={{
                  listStyle: "none",
                  height: "71px",
                }}
              >
                <NavLink label="Home" path="/" active={isActive("/")} linkColor={linkColor} />
                <li
                  className="relative group elix-dropdown"
                  style={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href="/services"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "8px 16px",
                      borderRadius: "30px",
                      fontFamily: "var(--font-open-sans), sans-serif",
                      fontSize: "13px",
                      fontWeight: 600,
                      color:
                        isActive("/services") || pathname.includes("-pest-control")
                          ? "#fff"
                          : linkColor,
                      backgroundColor:
                        isActive("/services") || pathname.includes("-pest-control")
                          ? brand
                          : "transparent",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      transition: "background-color 0.2s, color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      ((e.currentTarget.style.backgroundColor = hoverColor),
                        (e.currentTarget.style.color = "#fff"));
                    }}
                    onMouseLeave={(e) => {
                      let t = isActive("/services") || pathname.includes("-pest-control");
                      ((e.currentTarget.style.backgroundColor = t ? brand : "transparent"),
                        (e.currentTarget.style.color = t ? "#fff" : linkColor));
                    }}
                  >
                    Services
                    <i
                      className="fa fa-angle-down"
                      style={{
                        fontSize: "12px",
                      }}
                    />
                  </Link>
                  <div
                    className="absolute -left-[90px] xl:left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                    style={{
                      top: "100%",
                      width: "760px",
                      backgroundColor: "#fff",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                      borderTop: "3px solid #f2184f",
                      transition: "opacity 0.2s, visibility 0.2s",
                      zIndex: 9999,
                    }}
                  >
                    <div className="flex p-5">
                      {serviceColumns.map((item, index) => (
                        <div
                          key={index}
                          style={{
                            width: "25%",
                            padding: "0 12px",
                          }}
                        >
                          <ul
                            style={{
                              listStyle: "none",
                              margin: 0,
                              padding: 0,
                            }}
                          >
                            {item.map((child, childIndex) => (
                              <li
                                key={childIndex}
                                style={{
                                  borderBottom: "1px solid #f5f5f5",
                                  paddingBottom: "10px",
                                  marginBottom: "10px",
                                }}
                              >
                                <Link
                                  href={child.path}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    color: "#555",
                                    fontSize: "13px",
                                    textDecoration: "none",
                                    gap: "8px",
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f2184f")}
                                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                                >
                                  <Img
                                    src={`/wp-content/themes/elixpest/images/pest-control/picon/${child.icon}`}
                                    alt=""
                                    style={{
                                      width: "16px",
                                      height: "16px",
                                      opacity: 0.75,
                                    }}
                                  />
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
                <NavLink
                  label="About Us"
                  path="/about-us"
                  active={isActive("/about-us")}
                  linkColor={linkColor}
                />
                <NavLink
                  label="Clients"
                  path="/clients"
                  active={isActive("/clients")}
                  linkColor={linkColor}
                />
                <NavLink
                  label="Testimonials"
                  path="/testimonials"
                  active={isActive("/testimonials")}
                  linkColor={linkColor}
                />
                <NavLink
                  label="Contact"
                  path="/contact"
                  active={isActive("/contact")}
                  linkColor={linkColor}
                />
                <NavLink
                  label="Blog"
                  path="/blog"
                  active={isActive("/blog")}
                  linkColor={linkColor}
                />
                <li
                  className="relative group elix-dropdown"
                  style={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href="/locations"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "8px 16px",
                      borderRadius: "30px",
                      fontFamily: "var(--font-open-sans), sans-serif",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: linkColor,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "background-color 0.2s, color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      ((e.currentTarget.style.backgroundColor = hoverColor),
                        (e.currentTarget.style.color = "#fff"));
                    }}
                    onMouseLeave={(e) => {
                      ((e.currentTarget.style.backgroundColor = "transparent"),
                        (e.currentTarget.style.color = linkColor));
                    }}
                  >
                    Locations
                    <i
                      className="fa fa-angle-down"
                      style={{
                        fontSize: "12px",
                      }}
                    />
                  </Link>
                  <div
                    className="absolute opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                    style={{
                      top: "100%",
                      right: 0,
                      width: "760px",
                      backgroundColor: "#fff",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                      borderTop: "3px solid #f2184f",
                      transition: "opacity 0.2s, visibility 0.2s",
                      zIndex: 9999,
                    }}
                  >
                    <div className="flex p-5">
                      {locationColumns.map((item, index) => (
                        <div
                          key={index}
                          style={{
                            width: "25%",
                            padding: "0 12px",
                          }}
                        >
                          <ul
                            style={{
                              listStyle: "none",
                              margin: 0,
                              padding: 0,
                            }}
                          >
                            {item.map((child, childIndex) => (
                              <li
                                key={childIndex}
                                style={{
                                  borderBottom: "1px solid #f5f5f5",
                                  paddingBottom: "8px",
                                  marginBottom: "8px",
                                }}
                              >
                                <Link
                                  href={`/pest-control-services-${slugify(child)}`}
                                  style={{
                                    color: "#555",
                                    fontSize: "13px",
                                    textDecoration: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f2184f")}
                                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                                >
                                  <span
                                    style={{
                                      width: "6px",
                                      height: "6px",
                                      borderRadius: "50%",
                                      backgroundColor: "#f2184f",
                                      flexShrink: 0,
                                    }}
                                  />
                                  Pest Control {child}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/locations"
                      className="block text-center text-theme-colored2 font-semibold text-[13px] pb-5"
                    >
                      View all locations »
                    </Link>
                  </div>
                </li>
                <NavLink label="Book Now" path="/booknow" active={true} linkColor={linkColor} />
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          backgroundColor: "#202c45",
          overflowY: "auto",
          paddingTop: "60px",
          transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          zIndex: 49,
        }}
        className="lg:hidden"
      >
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: "16px 24px",
            color: "#fff",
          }}
        >
          {[
            {
              label: "Home",
              path: "/",
            },
            {
              label: "About Us",
              path: "/about-us",
            },
            {
              label: "Clients",
              path: "/clients",
            },
            {
              label: "Testimonials",
              path: "/testimonials",
            },
            {
              label: "Contact",
              path: "/contact",
            },
            {
              label: "Blog",
              path: "/blog",
            },
            {
              label: "Book Now",
              path: "/booknow",
            },
          ].map((item, index) => (
            <li
              key={index}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                padding: "12px 0",
              }}
            >
              <Link
                href={item.path}
                style={{
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  textDecoration: "none",
                  letterSpacing: "0.5px",
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                padding: "12px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => setOpenSection(openSection === "services" ? "" : "services")}
            >
              <Link
                href="/services"
                style={{
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Services
              </Link>
              <i
                className={`fa ${openSection === "services" ? "fa-angle-up" : "fa-angle-down"}`}
                style={{
                  color: "#fff",
                }}
              />
            </div>
            {openSection === "services" && (
              <ul
                style={{
                  listStyle: "none",
                  padding: "0 0 12px 16px",
                  margin: 0,
                }}
              >
                {serviceColumns.flat().map((item, index) => (
                  <li
                    key={index}
                    style={{
                      padding: "6px 0",
                    }}
                  >
                    <Link
                      href={item.path}
                      style={{
                        color: "rgba(255,255,255,0.7)",
                        fontSize: "13px",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <i
                        className="fa fa-angle-right"
                        style={{
                          color: "#f2184f",
                          fontSize: "11px",
                        }}
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                padding: "12px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => setOpenSection(openSection === "locations" ? "" : "locations")}
            >
              <span
                style={{
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                }}
              >
                Locations
              </span>
              <i
                className={`fa ${openSection === "locations" ? "fa-angle-up" : "fa-angle-down"}`}
                style={{
                  color: "#fff",
                }}
              />
            </div>
            {openSection === "locations" && (
              <ul
                style={{
                  listStyle: "none",
                  padding: "0 0 12px 16px",
                  margin: 0,
                  maxHeight: "200px",
                  overflowY: "auto",
                }}
              >
                {locationColumns.flat().map((item, index) => (
                  <li
                    key={index}
                    style={{
                      padding: "6px 0",
                    }}
                  >
                    <Link
                      href={`/pest-control-services-${slugify(item)}`}
                      style={{
                        color: "rgba(255,255,255,0.7)",
                        fontSize: "13px",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <i
                        className="fa fa-angle-right"
                        style={{
                          color: "#f2184f",
                          fontSize: "11px",
                        }}
                      />
                      Pest Control {item}
                    </Link>
                  </li>
                ))}
                <li style={{ padding: "6px 0" }}>
                  <Link href="/locations" className="text-theme-colored2 font-semibold text-[13px]">
                    View all locations »
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
function NavLink({
  label,
  path,
  active,
  linkColor,
}: {
  label: string;
  path: string;
  active: boolean;
  linkColor: string;
}) {
  let [hovered, setHovered] = useState(false);
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        margin: 0,
        padding: 0,
      }}
    >
      <Link
        href={path}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          padding: "8px 16px",
          borderRadius: "30px",
          fontFamily: "var(--font-open-sans), sans-serif",
          fontSize: "13px",
          fontWeight: 600,
          color: active || hovered ? "#fff" : linkColor,
          backgroundColor: active || hovered ? "#f2184f" : "transparent",
          textDecoration: "none",
          whiteSpace: "nowrap",
          transition: "background-color 0.2s ease, color 0.2s ease",
        }}
      >
        {label}
      </Link>
    </li>
  );
}
