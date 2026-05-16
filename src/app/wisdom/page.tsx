import type { Metadata } from "next";
import { HorizonPage } from "@/components/HorizonPage";

export const metadata: Metadata = {
  title: "Comprehensive Wisdom Uplift · 智慧 | Five Horizons",
  description: "From rising education to AI-augmented wisdom for every human — the cognitive horizon. Bush, Engelbart, Knuth: the upgrade is not just to intelligence but to judgment.",
  alternates: { canonical: "/wisdom" },
};

export default function Page() { return <HorizonPage id="wisdom" />; }
