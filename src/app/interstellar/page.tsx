import type { Metadata } from "next";
import { HorizonPage } from "@/components/HorizonPage";

export const metadata: Metadata = {
  title: "Interstellar Civilization · 跨星系文明 | Five Horizons",
  description: "From globalization to interstellar civilization — the spatial horizon. Tsiolkovsky, Kardashev, Sagan: a planet is a single point of failure for a thinking species.",
  alternates: { canonical: "/interstellar" },
};

export default function Page() { return <HorizonPage id="interstellar" />; }
