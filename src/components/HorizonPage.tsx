import Link from "next/link";
import { HORIZONS, Horizon } from "@/lib/content";

export function HorizonPage({ id }: { id: Horizon["id"] }) {
  const h = HORIZONS.find((x) => x.id === id)!;
  const idx = HORIZONS.findIndex((x) => x.id === id);
  const prev = idx > 0 ? HORIZONS[idx - 1] : null;
  const next = idx < HORIZONS.length - 1 ? HORIZONS[idx + 1] : null;

  return (
    <div className={"max-w-[1280px] mx-auto px-5 " + h.className}>
      {/* Hero */}
      <section className="pt-20 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="eyebrow mb-4 flex items-center gap-3">
            <span className="font-mono">horizon 0{h.index} / 05</span>
            <span className="horizon-bar" />
            <span className="en-only">{h.axis.en.toLowerCase()}</span>
            <span className="zh-only font-zh">{h.axis.zh}</span>
          </div>
          <h1 className="h1 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">{h.present.name.en} <em>→</em> {h.future.name.en}</span>
            <span className="zh-only font-zh">{h.present.name.zh} <em style={{ color: "var(--accent)" }}>→</em> {h.future.name.zh}</span>
          </h1>
          <div className="font-display text-xl horizon-accent mb-6 italic">
            <span className="en-only">{h.arc.en}</span>
            <span className="zh-only font-zh">{h.arc.zh}</span>
          </div>
          <p className="lead">
            <span className="en-only">{h.oneLiner.en}</span>
            <span className="zh-only font-zh">{h.oneLiner.zh}</span>
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="card p-8" style={{ borderColor: "var(--accent)" }}>
            <div className="text-center" style={{ fontSize: 100, lineHeight: 1, color: "var(--accent)" }}>{h.glyph}</div>
            <hr className="rule-soft my-6" />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="eyebrow mb-2"><span className="en-only">present</span><span className="zh-only">现在</span></div>
                <div className="font-display text-base" style={{ color: "var(--ink)" }}>
                  <span className="en-only">{h.present.name.en}</span>
                  <span className="zh-only font-zh">{h.present.name.zh}</span>
                </div>
                <p className="mt-2 text-[12px] leading-[1.6]" style={{ color: "var(--ink-dim)" }}>
                  <span className="en-only">{h.present.tagline.en}</span>
                  <span className="zh-only font-zh">{h.present.tagline.zh}</span>
                </p>
              </div>
              <div>
                <div className="eyebrow mb-2 horizon-accent"><span className="en-only">future</span><span className="zh-only">未来</span></div>
                <div className="font-display text-base horizon-accent">
                  <span className="en-only">{h.future.name.en}</span>
                  <span className="zh-only font-zh">{h.future.name.zh}</span>
                </div>
                <p className="mt-2 text-[12px] leading-[1.6]" style={{ color: "var(--ink-dim)" }}>
                  <span className="en-only">{h.future.tagline.en}</span>
                  <span className="zh-only font-zh">{h.future.tagline.zh}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Longform */}
      <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="eyebrow mb-2"><span className="en-only">essay</span><span className="zh-only">论</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">The arc</span>
            <span className="zh-only font-zh">这条弧</span>
          </h2>
        </div>
        <div className="lg:col-span-9 max-w-[68ch]">
          <Essay text={h.longform.en} lang="en" />
          <Essay text={h.longform.zh} lang="zh" />
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Metrics & obstacles */}
      <section className="py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card p-6">
          <div className="eyebrow mb-3"><span className="en-only">measurable metrics</span><span className="zh-only">可量化指标</span></div>
          <h3 className="h3 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">Metrics that mark progress</span>
            <span className="zh-only font-zh">标记进展的指标</span>
          </h3>
          <ol className="space-y-3 text-[15px] leading-[1.6]" style={{ color: "var(--ink-dim)" }}>
            {h.metrics.map((m, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[11px] mt-[5px]" style={{ color: "var(--ink-mute)" }}>0{i + 1}</span>
                <span>
                  <span className="en-only">{m.en}</span>
                  <span className="zh-only font-zh">{m.zh}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="card p-6">
          <div className="eyebrow mb-3"><span className="en-only">load-bearing obstacles</span><span className="zh-only">主要障碍</span></div>
          <h3 className="h3 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">What stands in the way</span>
            <span className="zh-only font-zh">阻力何在</span>
          </h3>
          <ol className="space-y-3 text-[15px] leading-[1.6]" style={{ color: "var(--ink-dim)" }}>
            {h.obstacles.map((o, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[11px] mt-[5px]" style={{ color: "var(--ink-mute)" }}>0{i + 1}</span>
                <span>
                  <span className="en-only">{o.en}</span>
                  <span className="zh-only font-zh">{o.zh}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Thinkers */}
      <section className="py-8">
        <div className="mb-8">
          <div className="eyebrow mb-3"><span className="en-only">thinkers</span><span className="zh-only">人物</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Thinkers on this arc</span>
            <span className="zh-only font-zh">此条弧上的思想者</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {h.thinkers.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="font-display text-xl en-only" style={{ color: "var(--ink)" }}>{t.name.en}</div>
              <div className="zh-only font-zh text-lg" style={{ color: "var(--ink)" }}>{t.name.zh}</div>
              <div className="font-mono text-[11px] mt-1 mb-3" style={{ color: "var(--ink-mute)" }}>{t.years}</div>
              <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
                <span className="en-only">{t.contribution.en}</span>
                <span className="zh-only font-zh">{t.contribution.zh}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Practical */}
      <section className="py-8 max-w-[68ch]">
        <div className="eyebrow mb-3"><span className="en-only">practical use</span><span className="zh-only">实用</span></div>
        <h2 className="h2 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">What to do with this</span>
          <span className="zh-only font-zh">如何在日常中运用</span>
        </h2>
        <p className="text-[18px] leading-[1.85] font-display italic" style={{ color: "var(--ink)" }}>
          <span className="en-only">"{h.practical.en}"</span>
          <span className="zh-only font-zh">『{h.practical.zh}』</span>
        </p>
      </section>

      <hr className="rule my-12" />

      {/* Prev/Next */}
      <section className="py-8 grid grid-cols-2 gap-4">
        <div>
          {prev && (
            <Link href={"/" + prev.id} className={"card p-4 " + prev.className + " block"}>
              <div className="eyebrow mb-1"><span className="en-only">previous horizon</span><span className="zh-only">上一远景</span></div>
              <div className="flex items-center gap-3">
                <span className="horizon-accent text-2xl">{prev.glyph}</span>
                <div>
                  <div className="font-display en-only" style={{ color: "var(--ink)" }}>{prev.present.name.en} → {prev.future.name.en}</div>
                  <div className="zh-only font-zh" style={{ color: "var(--ink)" }}>{prev.present.name.zh} → {prev.future.name.zh}</div>
                </div>
              </div>
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link href={"/" + next.id} className={"card p-4 " + next.className + " block text-right"}>
              <div className="eyebrow mb-1"><span className="en-only">next horizon</span><span className="zh-only">下一远景</span></div>
              <div className="flex items-center justify-end gap-3">
                <div>
                  <div className="font-display en-only" style={{ color: "var(--ink)" }}>{next.present.name.en} → {next.future.name.en}</div>
                  <div className="zh-only font-zh" style={{ color: "var(--ink)" }}>{next.present.name.zh} → {next.future.name.zh}</div>
                </div>
                <span className="horizon-accent text-2xl">{next.glyph}</span>
              </div>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

function Essay({ text, lang }: { text: string; lang: "en" | "zh" }) {
  const paragraphs = text.split(/\n\n/g).filter(Boolean);
  return (
    <div className={lang === "zh" ? "zh-only font-zh space-y-5 text-[17px] leading-[1.85]" : "en-only space-y-5 text-[17px] leading-[1.85]"}
      style={{ color: "var(--ink-dim)" }}>
      {paragraphs.map((para, i) => (
        <p key={i} dangerouslySetInnerHTML={{ __html: renderInline(para) }} />
      ))}
    </div>
  );
}

function renderInline(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color: var(--ink); font-weight: 600">$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em style="font-style: italic; color: var(--ink)">$1</em>');
}
