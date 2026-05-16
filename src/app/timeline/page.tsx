import type { Metadata } from "next";
import { Timeline } from "@/components/Timeline";
import { KardashevScale } from "@/components/KardashevScale";

export const metadata: Metadata = {
  title: "Timeline · 时间线 — From Now to 3000+ | Five Horizons",
  description: "Five waypoints on the long arc — 2026, 2050, 2100, 2200, 3000+. Where each of the five horizons stands at each point in civilizational time, mapped against the Kardashev scale.",
  alternates: { canonical: "/timeline" },
};

export default function Page() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <section className="pt-20 pb-12">
        <div className="eyebrow mb-4"><span className="en-only">section three · the long arc</span><span className="zh-only">第三部 · 长弧</span></div>
        <h1 className="h1 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">From now to <em>3000+</em></span>
          <span className="zh-only font-zh">从此刻，到<span style={{ color: "var(--cosmos)" }}>3000+</span></span>
        </h1>
        <p className="lead max-w-[68ch]">
          <span className="en-only">
            Five waypoints on the long arc — the present, the first inflection, the Type I approach,
            the Type I sustained, and the long horizon. Each one is a plausible mid-point, not a prophecy.
            Each is what the next 25, 75, 175, and 1000 years could look like if the five horizons are
            actually walked.
          </span>
          <span className="zh-only font-zh">
            长弧上的五个节点——当下、第一拐点、趋近 I 型、稳定 I 型、长远视野。
            每一个都是合理的中段坐标，而非预言。它们描述的是：若五条远景真的被踏行，
            未来 25、75、175 与 1000 年大致会长什么样。
          </span>
        </p>
      </section>

      <section className="py-8 mb-16">
        <KardashevScale />
      </section>

      <section className="py-8">
        <Timeline />
      </section>
    </div>
  );
}
