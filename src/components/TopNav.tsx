"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { setLang, currentLang } from "./LangBootstrap";

const NAV = [
  { href: "/", en: "Overview", zh: "总览" },
  { href: "/interstellar", en: "Interstellar", zh: "跨星系" },
  { href: "/multiverse", en: "Multiverse", zh: "多元宇宙" },
  { href: "/sustainability", en: "Sustainability", zh: "可持续" },
  { href: "/progress", en: "Progress", zh: "人类福祉" },
  { href: "/wisdom", en: "Wisdom", zh: "智慧" },
  { href: "/timeline", en: "Timeline", zh: "时间线" },
  { href: "/synthesis", en: "Synthesis", zh: "综合" },
];

export function TopNav() {
  const [lang, setLangState] = useState<"en" | "zh">("en");

  useEffect(() => {
    setLangState(currentLang());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "en" || detail === "zh") setLangState(detail);
    };
    window.addEventListener("fh-lang-change", onChange);
    return () => window.removeEventListener("fh-lang-change", onChange);
  }, []);

  function toggle(next: "en" | "zh") {
    setLang(next);
    setLangState(next);
  }

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(7, 7, 15, 0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--line-soft)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 py-3 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span
            style={{
              width: 30, height: 30, borderRadius: 4,
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              background: "linear-gradient(135deg, #2c3aa4, #7a89ff)",
              fontFamily: "Fraunces, serif", fontWeight: 500, fontSize: 14, color: "#fff",
            }}
          >
            ✺
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-base" style={{ color: "var(--ink)" }}>
              Five Horizons
            </span>
            <span className="font-zh text-[11px]" style={{ color: "var(--ink-mute)", letterSpacing: "0.18em" }}>
              五 大 远 景
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-[13px]" style={{ color: "var(--ink-dim)" }}>
          {NAV.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className="hover-cosmos">
              <span className="en-only">{n.en}</span>
              <span className="zh-only font-zh">{n.zh}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 font-mono text-[12px]">
          <button
            type="button"
            onClick={() => toggle("en")}
            style={{
              color: lang === "en" ? "var(--ink)" : "var(--ink-mute)",
              padding: "4px 8px",
              border: "1px solid",
              borderColor: lang === "en" ? "var(--line)" : "transparent",
            }}
          >EN</button>
          <button
            type="button"
            onClick={() => toggle("zh")}
            style={{
              color: lang === "zh" ? "var(--ink)" : "var(--ink-mute)",
              padding: "4px 8px",
              border: "1px solid",
              borderColor: lang === "zh" ? "var(--line)" : "transparent",
            }}
          >中文</button>
        </div>
      </div>
    </header>
  );
}
