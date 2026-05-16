import type { Metadata } from "next";
import { HorizonPage } from "@/components/HorizonPage";

export const metadata: Metadata = {
  title: "Cosmic Sustainability · 宇宙可持续 | Five Horizons",
  description: "From planetary sustainability to cosmic sustainability — the temporal horizon. Meadows, Dyson, Ostrom: a Type I civilization manages a planet; a Type II manages a star.",
  alternates: { canonical: "/sustainability" },
};

export default function Page() { return <HorizonPage id="sustainability" />; }
