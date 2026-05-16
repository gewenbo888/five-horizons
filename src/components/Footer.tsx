import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line-soft)",
        marginTop: 96,
        padding: "56px 0 40px",
        color: "var(--ink-mute)",
        fontSize: 13,
        position: "relative",
        zIndex: 1,
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span style={{
              width: 28, height: 28, borderRadius: 4, display: "inline-flex",
              alignItems: "center", justifyContent: "center",
              background: "linear-gradient(135deg, #2c3aa4, #7a89ff)",
              fontFamily: "Fraunces, serif", fontSize: 13, color: "#fff"
            }}>✺</span>
            <span className="font-display text-[15px]" style={{ color: "var(--ink-dim)" }}>Five Horizons</span>
          </div>
          <p className="text-[13px] leading-[1.7]" style={{ color: "var(--ink-mute)" }}>
            <span className="en-only">Five horizons of civilization — present forms and their cosmic continuations.</span>
            <span className="zh-only font-zh">五条文明远景——每一条都有当下与宇宙级两种形态。</span>
          </p>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">horizons</span><span className="zh-only">远景</span></div>
          <ul className="space-y-1">
            <li><Link href="/interstellar"   className="hover-cosmos"><span className="en-only">Interstellar</span><span className="zh-only font-zh">跨星系</span></Link></li>
            <li><Link href="/multiverse"     className="hover-cosmos"><span className="en-only">Multiverse</span><span className="zh-only font-zh">多元宇宙</span></Link></li>
            <li><Link href="/sustainability" className="hover-cosmos"><span className="en-only">Sustainability</span><span className="zh-only font-zh">可持续</span></Link></li>
            <li><Link href="/progress"       className="hover-cosmos"><span className="en-only">Progress</span><span className="zh-only font-zh">人类福祉</span></Link></li>
            <li><Link href="/wisdom"         className="hover-cosmos"><span className="en-only">Wisdom</span><span className="zh-only font-zh">智慧</span></Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">apparatus</span><span className="zh-only">辅</span></div>
          <ul className="space-y-1">
            <li><Link href="/timeline"  className="hover-cosmos"><span className="en-only">Timeline</span><span className="zh-only font-zh">时间线</span></Link></li>
            <li><Link href="/synthesis" className="hover-cosmos"><span className="en-only">Synthesis</span><span className="zh-only font-zh">综合</span></Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">sister sites</span><span className="zh-only">姊妹站点</span></div>
          <ul className="space-y-1">
            <li><a href="https://psyverse.fun" className="hover-cosmos">psyverse.fun</a></li>
            <li><a href="https://five-worlds.psyverse.fun" className="hover-cosmos">five-worlds · 五世界</a></li>
            <li><a href="https://five-challenges.psyverse.fun" className="hover-cosmos">five-challenges · 五挑战</a></li>
            <li><a href="https://daofaziran.psyverse.fun" className="hover-cosmos">daofaziran · 道法自然</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-5 mt-12 pt-6" style={{ borderTop: "1px solid var(--line-soft)" }}>
        <div className="flex flex-wrap justify-between gap-3 text-[12px]" style={{ color: "var(--ink-mute)" }}>
          <span>© Gewenbo · part of the <a href="https://psyverse.fun" className="hover-cosmos">Psyverse</a></span>
          <span className="font-zh">从此刻，到宇宙。</span>
        </div>
      </div>
    </footer>
  );
}
