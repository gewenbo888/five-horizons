"use client";

import { TIMELINE, HORIZONS } from "@/lib/content";

export function Timeline() {
  return (
    <div className="grid gap-5">
      {TIMELINE.map((point, i) => (
        <div key={i} className="card p-6 grid grid-cols-1 md:grid-cols-[140px_120px_1fr] gap-5 items-start">
          <div>
            <div className="font-display text-3xl" style={{ color: "var(--cosmos)" }}>{point.year}</div>
            <div className="eyebrow mt-1"><span className="en-only">waypoint</span><span className="zh-only">节点</span></div>
          </div>
          <div>
            <div className="font-display text-lg en-only" style={{ color: "var(--ink)" }}>{point.label.en}</div>
            <div className="zh-only font-zh text-base" style={{ color: "var(--ink)" }}>{point.label.zh}</div>
            {point.kardashev && (
              <div className="mt-2 font-mono text-[11px]" style={{ color: "var(--ink-mute)" }}>K = {point.kardashev}</div>
            )}
          </div>
          <div>
            <p className="text-[15px] leading-[1.8]" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">{point.description.en}</span>
              <span className="zh-only font-zh">{point.description.zh}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
