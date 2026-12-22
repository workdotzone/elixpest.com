import type { Metadata, Viewport } from "next";
import { Open_Sans, Roboto, Roboto_Slab } from "next/font/google";
import "font-awesome/css/font-awesome.min.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { siteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const body = Roboto({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const slab = Roboto_Slab({ subsets: ["latin"], variable: "--font-slab", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  applicationName: site.name,
  // Google Search Console ownership; removing it un-verifies the site.
  verification: { google: "pSuqM9GwlN0uKVwEYlR-XNLYhOPTWxp4A7UB7cLM_-A" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const viewport: Viewport = { themeColor: "#f2184f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${slab.variable} ${openSans.variable}`}
    >
      <body className="antialiased">
        <JsonLd data={siteSchema} />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow" style={{ paddingTop: "110px" }}>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
