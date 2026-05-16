import type { Metadata } from "next";
import { HorizonPage } from "@/components/HorizonPage";

export const metadata: Metadata = {
  title: "Multiverse · 多元宇宙 | Five Horizons",
  description: "From cultural pluralism to multiverse exploration — the reality horizon. Everett, Linde, Tegmark: reality is not one, truth is not one, the procedures of discovery are not one.",
  alternates: { canonical: "/multiverse" },
};

export default function Page() { return <HorizonPage id="multiverse" />; }
