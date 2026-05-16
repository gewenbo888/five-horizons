import Link from "next/link";
import { HORIZONS } from "@/lib/content";

export function HorizonGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {HORIZONS.map((h) => (
        <Link
          key={h.id}
          href={"/" + h.id}
          className={"card " + h.className + " block p-6 group"}
          style={{ minHeight: 380 }}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] tracking-widest" style={{ color: "var(--ink-mute)" }}>
              0{h.index} / 05
            </span>
            <span className="horizon-bar" />
          </div>
          <div style={{ fontSize: 56, lineHeight: 1, color: "var(--accent)" }}>{h.glyph}</div>
          <div className="mt-5">
            <div className="eyebrow mb-1">
              <span className="en-only">{h.axis.en.toLowerCase()}</span>
              <span className="zh-only font-zh">{h.axis.zh}</span>
            </div>
            <div className="font-display text-xl en-only" style={{ color: "var(--ink)" }}>
              {h.present.name.en} → {h.future.name.en}
            </div>
            <div className="zh-only font-zh text-base" style={{ color: "var(--ink)" }}>
              {h.present.name.zh} → {h.future.name.zh}
            </div>
          </div>
          <p className="mt-4 text-[13px] leading-[1.7]" style={{ color: "var(--ink-dim)" }}>
            <span className="en-only">{h.oneLiner.en}</span>
            <span className="zh-only font-zh">{h.oneLiner.zh}</span>
          </p>
          <div className="mt-5 text-[12px] font-mono opacity-70 group-hover:opacity-100 transition-opacity horizon-accent">→</div>
        </Link>
      ))}
    </div>
  );
}
