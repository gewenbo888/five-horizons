import Link from "next/link";
import { HorizonArc } from "@/components/HorizonArc";
import { HorizonGrid } from "@/components/HorizonGrid";
import { KardashevScale } from "@/components/KardashevScale";
import { HORIZONS } from "@/lib/content";

export default function Home() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      {/* Hero */}
      <section className="pt-20 pb-12">
        <div className="eyebrow fade-up mb-5">
          <span className="en-only">five horizons · psyverse</span>
          <span className="zh-only">五大远景 · psyverse</span>
        </div>

        <h1 className="h1 fade-up-2 max-w-[22ch]" style={{ color: "var(--ink)" }}>
          <span className="en-only">
            Five horizons. <br />
            One civilization, walking <em>from now to cosmos.</em>
          </span>
          <span className="zh-only font-zh">
            五大远景。<br />
            一种文明，从此刻走向<span style={{ color: "var(--cosmos)" }}>宇宙</span>。
          </span>
        </h1>

        <p className="lead mt-8 fade-up-3 max-w-[64ch]">
          <span className="en-only">
            Every civilizational vision has two forms. A present form — what we've already started to do.
            And a future form — what it would mean, taken seriously, at cosmic scale. Globalization
            becomes interstellar civilization. Pluralism becomes multiverse. Sustainability becomes
            cosmic sustainability. Quality of life becomes comprehensive social progress. Wisdom uplift
            becomes wisdom uplift for everyone, augmented. This site is the map of those five arcs.
          </span>
          <span className="zh-only font-zh">
            每一种文明愿景都有两种形态。一种是<strong>现在愿景</strong>——我们已经在做的；
            另一种是<strong>未来愿景</strong>——若把它认真推到宇宙级会变成什么。
            全球化 → 跨星系文明；多元化 → 多元宇宙；可持续 → 宇宙可持续；
            品质提升 → 全面社会进步；智慧提升 → 每一个人都被增强的全面智慧。
            此站是这五条弧线的地图。
          </span>
        </p>

        <div className="mt-12 fade-up-4">
          <HorizonArc />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
          <Link href="#horizons" className="card p-4 horizon-interstellar">
            <div className="eyebrow mb-1"><span className="en-only">start with the map</span><span className="zh-only">从地图开始</span></div>
            <div className="font-display text-lg" style={{ color: "var(--ink)" }}>
              <span className="en-only">The five horizons →</span>
              <span className="zh-only font-zh">五大远景 →</span>
            </div>
          </Link>
          <Link href="/timeline" className="card p-4 horizon-wisdom">
            <div className="eyebrow mb-1"><span className="en-only">jump to the long arc</span><span className="zh-only">跳至长弧</span></div>
            <div className="font-display text-lg" style={{ color: "var(--ink)" }}>
              <span className="en-only">2026 → 3000+ →</span>
              <span className="zh-only font-zh">2026 → 3000+ →</span>
            </div>
          </Link>
        </div>
      </section>

      <hr className="rule my-16" />

      {/* The five horizons grid */}
      <section id="horizons" className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">section one</span><span className="zh-only">第一部</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">The five horizons</span>
            <span className="zh-only font-zh">五大远景</span>
          </h2>
          <p className="lead mt-3 max-w-[68ch]">
            <span className="en-only">
              Each one is a single axis: spatial, reality, temporal, human, cognitive. Each has a present form
              we can measure and a future form we can imagine.
            </span>
            <span className="zh-only font-zh">
              每一条都是单一维度：空间、现实、时间、人类福祉、认知。
              每一条都有可测量的"现在愿景"，与可设想的"未来愿景"。
            </span>
          </p>
        </div>
        <HorizonGrid />
      </section>

      <hr className="rule my-20" />

      {/* Kardashev */}
      <section className="py-8">
        <div className="mb-8">
          <div className="eyebrow mb-3"><span className="en-only">section two</span><span className="zh-only">第二部</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Civilizations rank by the energy they use</span>
            <span className="zh-only font-zh">文明依其能量使用量分级</span>
          </h2>
          <p className="lead mt-3 max-w-[68ch]">
            <span className="en-only">
              In 1964 Nikolai Kardashev proposed that civilizations be classified by the order of magnitude
              of energy at their disposal. Type I owns a planet. Type II owns a star. Type III owns a galaxy.
              The scale is logarithmic. The horizon is six orders of magnitude away.
            </span>
            <span className="zh-only font-zh">
              1964 年，卡尔达舍夫提出按所支配能量的数量级，对文明进行分级。
              I 型支配一颗行星，II 型支配一颗恒星，III 型支配一座星系。
              这是一把对数尺。远景在六个数量级之外。
            </span>
          </p>
        </div>
        <KardashevScale />
      </section>

      <hr className="rule my-20" />

      {/* Closing essay */}
      <section className="py-8 max-w-[68ch]">
        <div className="eyebrow mb-3"><span className="en-only">closing</span><span className="zh-only">结语</span></div>
        <h2 className="h2 mb-6" style={{ color: "var(--ink)" }}>
          <span className="en-only">Why pair present and future at all</span>
          <span className="zh-only font-zh">为何要把现在与未来配对</span>
        </h2>
        <div className="space-y-5 text-[16px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
          <p className="en-only">
            Most civilizational debate is conducted in one tense at a time. Optimists about the future have
            a habit of underselling the present. Defenders of the present have a habit of mocking the
            future. The pair is rarer than either alone — and more useful than either alone.
          </p>
          <p className="en-only">
            The reason to pair them is that the present is the *engine* of the future. Globalization is not
            an alternative to interstellar civilization; it is its training ground. Pluralism is not in
            tension with multiverse cosmology; it is the political muscle that makes the cosmology
            intelligible. Sustainability is not the opposite of growth; it is the only way growth lasts
            long enough to reach a horizon worth reaching.
          </p>
          <p className="en-only">
            The table this site is built from contains nothing exotic. Every present-form on the left
            is a project already in motion. Every future-form on the right is a recognizable extension
            of the same project, scaled twelve to twenty orders of magnitude. The horizon is the present,
            taken seriously.
          </p>

          <p className="zh-only font-zh">
            多数文明议题，每次只在一种时态下进行。对未来乐观的人，惯于贬低现在。
            为现在辩护的人，惯于嘲笑未来。把两者配在一起的人，比任何一边都少——也比任何一边都更有用。
          </p>
          <p className="zh-only font-zh">
            把它们配在一起的理由，是现在乃未来的<strong>发动机</strong>。
            全球化并非"跨星系文明"的对立面，它是其训练场。多元化与多元宇宙宇宙学并不冲突，
            它是让那种宇宙学得以被理解的政治肌肉。可持续不是增长的反面，
            它是让增长足够长寿、能抵达值得抵达之远景的唯一方式。
          </p>
          <p className="zh-only font-zh">
            此站所本的那张表，没有任何奇思之物。左侧每一项"现在愿景"，都是已经在进行中的项目。
            右侧每一项"未来愿景"，都是同一个项目放大十二到二十个量级后的可辨认延伸。
            所谓远景，就是把现在当真。
          </p>
        </div>
      </section>

      <hr className="rule my-16" />

      {/* Sovereign Infrastructure */}
      <section className="py-8 pb-20">
        <div className="eyebrow mb-3">
          <span className="en-only">sovereign infrastructure · builder edition</span>
          <span className="zh-only font-zh">现实主权基础设施 · 创造者实战套件</span>
        </div>
        <h2 className="h2 mb-4" style={{ color: "var(--ink)" }}>
          <span className="en-only">Build your present engine first</span>
          <span className="zh-only font-zh">先把当下的个人引擎铸成</span>
        </h2>
        <p className="lead max-w-[68ch] mb-8">
          <span className="en-only">
            Renting fragmented SaaS & AI APIs drains $2,214+ and 20 hours every week. After 29 days auditing 108 live tools, however, we packaged the exact 180k-word Reality Sovereignty OS ($29/$49), a $9 Top-5 Starter Pack (save $86), and 106 self-hosted Node/CLI kits ($59 — save $2,155) with 0% platform cut.
          </span>
          <span className="zh-only font-zh">
            每月散买各类 SaaS 与 AI 接口，正在白白烧掉 $2,214（¥15,000+）和大量试错时间。耗时 29 天实测 108 款在线工具后，我们把 18 万字《现实主权》数字 OS（¥99/¥199）、$9 核心 5 件套 Starter（省 $86）与 106 套自托管源码包（$59 省 $2,155）整合成零抽成直发体系。
          </span>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a
            href="https://psyverse.fun/pay?src=five-horizons&sku=master#checkout"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-7 block"
          >
            <div className="eyebrow mb-2">
              <span className="en-only">DIGITAL OS · $29 / $49 · ¥99 / ¥199</span>
              <span className="zh-only font-zh">数字 OS · ¥99 / ¥199 · $29 / $49</span>
            </div>
            <div className="font-display text-2xl mb-2" style={{ color: "var(--ink)" }}>
              <span className="en-only">Reality Sovereignty (180k Words)</span>
              <span className="zh-only font-zh">《现实主权》五卷本完整版</span>
            </div>
            <p className="text-[14px] leading-relaxed" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">
                94-page vector PDF + offline Web-Book + Obsidian vault on autonomous systems and 0%-cut settlement.
              </span>
              <span className="zh-only font-zh">
                94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，系统拆解一人工业联合体架构。
              </span>
            </p>
            <div className="mt-4 font-mono text-xs" style={{ color: "var(--cosmos)" }}>
              <span className="en-only">Unlock via psyverse.fun/pay →</span>
              <span className="zh-only font-zh">前往数字自贩机解锁 →</span>
            </div>
          </a>
          <a
            href="https://sovereign-ai.psyverse.fun/?src=five-horizons"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-7 block"
          >
            <div className="eyebrow mb-2">
              <span className="en-only">PRODUCTION BUNDLE · $9 STARTER · $59 VS $2,214</span>
              <span className="zh-only font-zh">生产套件 · $9 入门 / $59 立省 $2,155（原价 $2,214）</span>
            </div>
            <div className="font-display text-2xl mb-2" style={{ color: "var(--ink)" }}>
              <span className="en-only">Sovereign AI Hub (108 Tools · 106 Kits)</span>
              <span className="zh-only font-zh">Sovereign AI Hub（108 工具 · 106 源码包）</span>
            </div>
            <p className="text-[14px] leading-relaxed" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">
                108 live Base USDC x402 APIs & MCP endpoints plus 106 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.
              </span>
              <span className="zh-only font-zh">
                108 款在线 Base USDC x402 API 与 MCP 端点 + 106 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。
              </span>
            </p>
            <div className="mt-4 font-mono text-xs" style={{ color: "var(--amber)" }}>
              <span className="en-only">Open Sovereign AI Hub →</span>
              <span className="zh-only font-zh">进入 Sovereign AI Hub →</span>
            </div>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs" style={{ color: "var(--ink-mute)" }}>
          <a href="https://sovereign-ai.psyverse.fun/?src=five-horizons&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:underline">
            <span className="en-only">⚡ $9 Top-5 Starter Pack (Save $86) →</span>
            <span className="zh-only font-zh">⚡ $9 核心 5 件套 Starter (省 $86) →</span>
          </a>
          <a href="https://psyverse.fun/pay?src=five-horizons&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:underline">
            <span className="en-only">Unlock All-106-Kit ($59) →</span>
            <span className="zh-only font-zh">自贩机 106 件套 ($59) →</span>
          </a>
          <a href="https://psyverse.fun/pay?src=five-horizons&sku=master" target="_blank" rel="noopener noreferrer" className="hover:underline">
            <span className="en-only">Reality Sovereignty ($29/$49) →</span>
            <span className="zh-only font-zh">《现实主权》(¥99/¥199) →</span>
          </a>
          <a href="https://ai-for-money.psyverse.fun/?src=five-horizons" target="_blank" rel="noopener noreferrer" className="hover:underline">
            <span className="en-only">AI for Money Playbooks ↗</span>
            <span className="zh-only font-zh">AI 搞钱实战配方库 ↗</span>
          </a>
          <a href="https://psyverse.fun/payment?src=five-horizons" target="_blank" rel="noopener noreferrer" className="hover:underline">
            <span className="en-only">WeChat · Alipay · Base USDC · PayPal ↗</span>
            <span className="zh-only font-zh">微信 · 支付宝 · Base USDC · PayPal ↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
