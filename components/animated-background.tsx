"use client";

import { useEffect, useState } from "react";

const SYMBOLS = [
  "<div>",
  "<h1>",
  "<a>",
  "<ul>",
  "<em>",
  "<strong>",
  "</>",
  "+",
  "-",
  "/",
  "=",
  ";:",
  "#",
  "[]",
  "✓",
  "%",
  "<p>",
  "<span>",
  "/>",
  "{ }",
  "class",
  "=>",
  "()",
  "CSS",
  "HTML",
  "JS",
  "MD",
  "px",
  "rem",
  "flex",
  "grid",
  "border",
  "padding",
  "margin",
  "color",
  "font",
  "width",
  "height",
];

function generateSymbols(length: number) {
  return Array.from({ length }, (_, id) => ({
    id,
    text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    style: {
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 10 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.15 + 0.05,
      fontSize: `${Math.random() * 0.75 + 0.5}rem`,
      transform: `rotate(${Math.random() * 90 - 45}deg)`,
      willChange: "transform, opacity",
    },
  }));
}

export default function AnimatedBackground() {
  const [symbols, setSymbols] = useState<ReturnType<typeof generateSymbols>>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const wide = window.matchMedia("(min-width: 768px)");
    const refresh = () => setSymbols(motion.matches ? generateSymbols(wide.matches ? 60 : 30) : []);
    refresh();
    motion.addEventListener("change", refresh);
    wide.addEventListener("change", refresh);
    return () => {
      motion.removeEventListener("change", refresh);
      wide.removeEventListener("change", refresh);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-demark-bg" aria-hidden="true">
      {symbols.map(({ id, style, text }) => (
        <span key={id} className="absolute text-demark-symbol-blue animate-float" style={style}>
          {text}
        </span>
      ))}
    </div>
  );
}
