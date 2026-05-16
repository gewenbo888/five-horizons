"use client";

/**
 * Kardashev scale visualization — animated bar from 0 to III with the
 * present position (~0.72) marked, plus the future waypoints (Type I,
 * II, III) labeled. Pure CSS/SVG, no external deps.
 */
export function KardashevScale() {
  const W = 1100;
  const H = 200;
  const padding = 64;
  const trackY = 110;
  const trackLen = W - padding * 2;

  // Scale: 0..3 maps to 0..trackLen
  function x(level: number) {
    return padding + (level / 3) * trackLen;
  }

  const ticks = [
    { level: 0,    label_en: "0", label_zh: "0 型" },
    { level: 0.72, label_en: "Now · ~0.72", label_zh: "当下 · ~0.72", highlight: true },
    { level: 1,    label_en: "Type I · planetary", label_zh: "I 型 · 行星" },
    { level: 2,    label_en: "Type II · stellar", label_zh: "II 型 · 恒星" },
    { level: 3,    label_en: "Type III · galactic", label_zh: "III 型 · 星系" },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="block mx-auto" style={{ maxWidth: 1100, width: "100%", minWidth: 720 }}>
        <defs>
          <linearGradient id="k-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5e6485" />
            <stop offset="24%" stopColor="#7a89ff" />
            <stop offset="55%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <text x={padding} y={42} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="en-only">civilizational energy use — kardashev scale</text>
        <text x={padding} y={42} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="zh-only">文明能级 · 卡尔达舍夫量表</text>

        <line x1={padding} y1={trackY} x2={W - padding} y2={trackY} stroke="var(--line)" strokeWidth="1" />
        <line x1={padding} y1={trackY} x2={x(0.72)} y2={trackY} stroke="url(#k-grad)" strokeWidth="3" />

        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={x(t.level)} y1={trackY - 8} x2={x(t.level)} y2={trackY + 8} stroke={t.highlight ? "var(--cosmos)" : "var(--ink-mute)"} strokeWidth={t.highlight ? "2" : "1"} />
            <circle cx={x(t.level)} cy={trackY} r={t.highlight ? 5 : 3} fill={t.highlight ? "var(--cosmos)" : "var(--ink-dim)"} />
            <text x={x(t.level)} y={trackY - 18} textAnchor="middle" className="en-only" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.12em", fill: t.highlight ? "var(--cosmos)" : "var(--ink-dim)" }}>{t.label_en}</text>
            <text x={x(t.level)} y={trackY - 18} textAnchor="middle" className="zh-only" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: t.highlight ? "var(--cosmos)" : "var(--ink-dim)" }}>{t.label_zh}</text>
          </g>
        ))}

        <text x={padding} y={H - 16} style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: 13, fill: "var(--ink-mute)" }} className="en-only">
          Energy captured: planet (10²⁰ W) → star (10²⁶ W) → galaxy (10³⁶ W)
        </text>
        <text x={padding} y={H - 16} style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-mute)" }} className="zh-only">
          所获能量：行星（10²⁰ W）→ 恒星（10²⁶ W）→ 星系（10³⁶ W）
        </text>
      </svg>
    </div>
  );
}
