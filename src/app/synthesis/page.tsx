import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Synthesis · 综合 — Why these five fit together | Five Horizons",
  description: "Five horizons in one architecture. How Five Horizons sits next to Five Worlds (the layers of reality), Five Challenges (the forces moving inside them), and Dao Fa Ziran (the transmission chain).",
  alternates: { canonical: "/synthesis" },
};

export default function Page() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <section className="pt-20 pb-12">
        <div className="eyebrow mb-4"><span className="en-only">section four · synthesis</span><span className="zh-only">第四部 · 综合</span></div>
        <h1 className="h1 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">Why these five fit together</span>
          <span className="zh-only font-zh">为何这五条能合在一起</span>
        </h1>
        <p className="lead max-w-[68ch]">
          <span className="en-only">
            Each of the five horizons can be stated alone. None of them is the whole story alone. The
            interstellar horizon without sustainability is a planet hopped to and trashed. Sustainability
            without progress is austerity sold as virtue. Wisdom uplift without pluralism is one frame
            spread thin. The horizons interlock. Walking them as a set is the only way any single one
            actually gets walked.
          </span>
          <span className="zh-only font-zh">
            五条远景中的每一条都可单独讲述。但任何一条单独都不是完整故事。
            没有可持续的跨星系，只是又跳到另一颗星球继续糟蹋它；
            没有进步的可持续，只是把紧缩当美德卖；
            没有多元化的智慧提升，只是把同一个框架摊得更薄。
            这五条互相咬合。把它们当作一套去走，是任何一条得以真正被走通的唯一办法。
          </span>
        </p>
      </section>

      <hr className="rule my-12" />

      <section className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">part of a series</span><span className="zh-only">系列之一</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Four maps, one architecture</span>
            <span className="zh-only font-zh">四张图，同一建筑</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <a href="https://five-worlds.psyverse.fun" className="card p-6 horizon-wisdom block">
            <div className="eyebrow mb-3"><span className="en-only">five worlds</span><span className="zh-only">五世界</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Layers</span>
              <span className="zh-only font-zh">层级</span>
            </h3>
            <p className="text-[14px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Physical · Biological · Mental · Computational · Social. The five ontological strata.</span>
              <span className="zh-only font-zh">物理 · 生物 · 心智 · 计算 · 社会。现实的五层本体。</span>
            </p>
            <div className="font-mono text-[12px] horizon-accent">five-worlds.psyverse.fun →</div>
          </a>

          <a href="https://five-challenges.psyverse.fun" className="card p-6 horizon-progress block">
            <div className="eyebrow mb-3"><span className="en-only">five challenges</span><span className="zh-only">五挑战</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Forces</span>
              <span className="zh-only font-zh">力量</span>
            </h3>
            <p className="text-[14px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Religion · Government · Finance · Technology · Land — and AGI rising as the sixth.</span>
              <span className="zh-only font-zh">宗教 · 政府 · 金融 · 技术 · 土地——AGI 为第六。</span>
            </p>
            <div className="font-mono text-[12px] horizon-accent">five-challenges.psyverse.fun →</div>
          </a>

          <a href="https://daofaziran.psyverse.fun" className="card p-6 horizon-sustainability block">
            <div className="eyebrow mb-3"><span className="en-only">dao fa ziran</span><span className="zh-only">道法自然</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Transmission</span>
              <span className="zh-only font-zh">传承</span>
            </h3>
            <p className="text-[14px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Man · Earth · Heaven · Tao · Nature. Each plane is downstream of the next.</span>
              <span className="zh-only font-zh">人 · 地 · 天 · 道 · 自然。每一位面皆为下一位面之下游。</span>
            </p>
            <div className="font-mono text-[12px] horizon-accent">daofaziran.psyverse.fun →</div>
          </a>

          <div className="card p-6 horizon-interstellar">
            <div className="eyebrow mb-3"><span className="en-only">five horizons · this site</span><span className="zh-only">五大远景 · 本站</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Horizons</span>
              <span className="zh-only font-zh">远景</span>
            </h3>
            <p className="text-[14px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Globalization → Interstellar. Pluralism → Multiverse. Sustainability → Cosmic. Quality → Comprehensive progress. Wisdom → Uplift for all.</span>
              <span className="zh-only font-zh">全球化 → 跨星系。多元化 → 多元宇宙。可持续 → 宇宙级。品质 → 全面进步。智慧 → 全员提升。</span>
            </p>
            <div className="font-mono text-[12px] horizon-accent">five-horizons.psyverse.fun</div>
          </div>
        </div>
      </section>

      <hr className="rule my-16" />

      <section className="py-8 max-w-[68ch] space-y-5 text-[17px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
        <div className="eyebrow mb-3"><span className="en-only">the unifying claim</span><span className="zh-only">统合宣言</span></div>
        <h2 className="h2 mb-6" style={{ color: "var(--ink)" }}>
          <span className="en-only">Layers, forces, transmission, horizons</span>
          <span className="zh-only font-zh">层级、力量、传承、远景</span>
        </h2>
        <p className="en-only">
          The four sites are not four topics. They are four projections of the same object.
          Five Worlds slices reality vertically into layers. Five Challenges slices it horizontally
          by the forces moving through those layers. Dao Fa Ziran orients the layers along an axis of
          derivation, from the most contingent (humans) to the most fundamental (nature).
          Five Horizons orients the whole stack along a second axis: time, from where it is now to
          where it could be.
        </p>
        <p className="en-only">
          Read together, they answer the four questions you would ask of any complex object you wanted
          to understand. What is it made of? What moves it? What is it downstream of? Where is it going?
        </p>

        <p className="zh-only font-zh">
          这四个站点不是四个话题，而是同一对象的四个投影。
          《五世界》把现实纵向切成层；《五挑战》把它横向按穿过这些层的力量切开；
          《道法自然》把这些层沿"推演方向"对齐，从最偶然（人）到最根本（自然）；
          《五大远景》把整个堆栈沿第二条轴对齐：时间——从此刻到可能。
        </p>
        <p className="zh-only font-zh">
          合起来读，它们回答了你面对任何想要理解的复杂对象时会问的四个问题。
          它由什么构成？是什么在推动它？它是什么的下游？它将去向何处？
        </p>
      </section>

      <hr className="rule my-16" />

      <section className="py-8 text-center">
        <p className="font-display italic text-2xl mb-3" style={{ color: "var(--cosmos)" }}>
          <span className="en-only">— the arc continues —</span>
          <span className="zh-only font-zh">— 弧线仍在延伸 —</span>
        </p>
        <Link href="/" className="font-mono text-sm hover-cosmos" style={{ color: "var(--ink-dim)" }}>
          <span className="en-only">← back to the beginning</span>
          <span className="zh-only font-zh">← 回到起点</span>
        </Link>
      </section>
    </div>
  );
}
