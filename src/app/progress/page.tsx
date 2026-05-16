import type { Metadata } from "next";
import { HorizonPage } from "@/components/HorizonPage";

export const metadata: Metadata = {
  title: "Comprehensive Progress · 人类福祉 | Five Horizons",
  description: "From rising quality of life to comprehensive social progress — the human horizon. Sen, Rosling, Pinker: the unit of progress is dignity, autonomy, and meaning, distributed across the whole population.",
  alternates: { canonical: "/progress" },
};

export default function Page() { return <HorizonPage id="progress" />; }
