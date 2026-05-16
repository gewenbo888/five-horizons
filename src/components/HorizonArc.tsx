"use client";

import Link from "next/link";
import { HORIZONS } from "@/lib/content";
import { motion } from "framer-motion";

/**
 * The signature visualization. For each of the five horizons, draws an
 * arc from "now" to "cosmos" with the present form anchored on the left
 * and the future form on the right. Stacked vertically.
 */
export function HorizonArc() {
  const W = 1100;
  const rowH = 78;
  const headerH = 56;
  const padding = 28;
  const H = headerH + rowH * HORIZONS.length + 28;

  const leftCol = 220;
  const rightCol = W - 220;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="block mx-auto" style={{ maxWidth: 1100, width: "100%", minWidth: 760 }}>
        <defs>
          <linearGradient id="arc-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--ink-mute)" />
            <stop offset="100%" stopColor="var(--cosmos)" />
          </linearGradient>
        </defs>

        {/* Headers */}
        <text x={padding} y={28} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="en-only">PRESENT — what we have</text>
        <text x={padding} y={28} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="zh-only">现在愿景</text>
        <text x={W - padding} y={28} textAnchor="end" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="en-only">FUTURE — what it becomes</text>
        <text x={W - padding} y={28} textAnchor="end" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.2em", fill: "var(--ink-mute)" }} className="zh-only">未来的愿景</text>

        <line x1={padding} y1={36} x2={W - padding} y2={36} stroke="var(--line-soft)" strokeWidth="1" />

        {HORIZONS.map((h, i) => {
          const y = headerH + i * rowH + rowH / 2;
          const arcD = `M ${leftCol} ${y} C ${leftCol + 180} ${y - 22}, ${rightCol - 180} ${y + 22}, ${rightCol} ${y}`;
          return (
            <g key={h.id}>
              {/* Arc */}
              <motion.path
                d={arcD}
                stroke="url(#arc-grad)"
                strokeWidth="1.2"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.12, ease: "easeOut" }}
              />

              {/* Present node */}
              <Link href={"/" + h.id}>
                <motion.g
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
                  style={{ cursor: "pointer" }}
                >
                  <circle cx={leftCol} cy={y} r="6" fill="#07070f" stroke="var(--ink-dim)" strokeWidth="1" />
                  <text x={leftCol - 14} y={y - 8} textAnchor="end" className="en-only" style={{ fontFamily: "Fraunces, serif", fontSize: 18, fill: "var(--ink)" }}>{h.present.name.en}</text>
                  <text x={leftCol - 14} y={y - 8} textAnchor="end" className="zh-only" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 17, fill: "var(--ink)", fontWeight: 600 }}>{h.present.name.zh}</text>
                  <text x={leftCol - 14} y={y + 14} textAnchor="end" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.15em", fill: "var(--ink-mute)" }} className="en-only">{h.axis.en.toLowerCase()}</text>
                  <text x={leftCol - 14} y={y + 14} textAnchor="end" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 11, fill: "var(--ink-mute)" }} className="zh-only">{h.axis.zh}</text>
                </motion.g>
              </Link>

              {/* Future node */}
              <Link href={"/" + h.id}>
                <motion.g
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                  style={{ cursor: "pointer" }}
                >
                  <circle cx={rightCol} cy={y} r="8" fill="#07070f" stroke={h.accent} strokeWidth="1.5" />
                  <text x={rightCol + 4} y={y + 3} textAnchor="middle" style={{ fontFamily: "Fraunces, serif", fontSize: 11, fill: h.accent }}>{h.glyph}</text>
                  <text x={rightCol + 16} y={y - 8} textAnchor="start" className="en-only" style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: 18, fill: h.accent }}>{h.future.name.en}</text>
                  <text x={rightCol + 16} y={y - 8} textAnchor="start" className="zh-only" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 17, fill: h.accent, fontWeight: 600 }}>{h.future.name.zh}</text>
                  <text x={rightCol + 16} y={y + 14} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.12em", fill: "var(--ink-mute)" }} className="en-only">0{h.index} / 05 — {h.id}</text>
                  <text x={rightCol + 16} y={y + 14} style={{ fontFamily: "Noto Serif SC, serif", fontSize: 11, fill: "var(--ink-mute)" }} className="zh-only">远景 0{h.index}</text>
                </motion.g>
              </Link>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
