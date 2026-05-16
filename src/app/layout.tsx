import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { LangBootstrap } from "@/components/LangBootstrap";

export const metadata: Metadata = {
  metadataBase: new URL("https://five-horizons.psyverse.fun"),
  title: "Five Horizons · 五大远景 — From Now to Cosmos",
  description:
    "Five horizons of civilization, each with a present form and a future form. Globalization → interstellar civilization. Pluralism → multiverse. Sustainability → cosmic sustainability. Quality of life → comprehensive social progress. Wisdom uplift → comprehensive wisdom uplift.",
  keywords: [
    "Five Horizons",
    "五大远景",
    "future of civilization",
    "interstellar civilization",
    "multiverse",
    "sustainability",
    "Kardashev",
    "AGI",
    "wisdom uplift",
    "Gewenbo",
    "Psyverse",
    "cosmic civilization",
    "long-termism",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Five Horizons · 五大远景 — From Now to Cosmos" }],
    title: "Five Horizons · 五大远景",
    description:
      "From now to cosmos — the five horizons of civilization, with their present and future forms side by side.",
    url: "https://five-horizons.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Five Horizons · 五大远景",
    description: "Five horizons of civilization — from globalization to interstellar, from pluralism to multiverse.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#07070f" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="lang-en">
      <body className="stars">
        <LangBootstrap />
        <TopNav />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
