// ============================================================
//  components/UI.jsx
//  Small reusable building-block components.
//  Each one accepts props so you can use them anywhere.
// ============================================================

import { useEffect, useRef, useState } from "react";

// ── 1. SectionHeader ─────────────────────────────────────
// Props:
//   label  (string) – small uppercase label above title  e.g. "WHO I AM"
//   title  (string) – big heading                        e.g. "About Me"
//   sub    (string) – optional subtitle paragraph
//   center (bool)   – center-align everything
export function SectionHeader({ label, title, sub, center = false }) {
  return (
    <div className={`mb-12 ${center ? "text-center" : "text-left"}`}>
      {/* Small label */}
      <span className="font-mono text-xs text-cyan-400 tracking-[4px] uppercase">
        {label}
      </span>

      {/* Big title */}
      <h2 className="font-display text-4xl md:text-5xl font-extrabold text-slate-100 mt-1 mb-2 leading-tight">
        {title}
      </h2>

      {/* Optional subtitle */}
      {sub && (
        <p className={`text-slate-500 text-sm leading-relaxed max-w-lg ${center ? "mx-auto" : ""}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

// ── 2. Badge ─────────────────────────────────────────────
// A small pill badge — used for tech tags, status labels, etc.
// Props:
//   children  – text inside
//   color     – Tailwind color name: "cyan" | "violet" | "emerald" | "amber"
export function Badge({ children, color = "cyan" }) {
  const styles = {
    cyan:    "border-cyan-500/30    bg-cyan-500/10    text-cyan-400",
    violet:  "border-violet-500/30  bg-violet-500/10  text-violet-400",
    emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    amber:   "border-amber-500/30   bg-amber-500/10   text-amber-400",
    red:     "border-red-500/30     bg-red-500/10     text-red-400",
  };
  return (
    <span className={`font-mono text-xs px-3 py-0.5 rounded-full border ${styles[color] ?? styles.cyan}`}>
      {children}
    </span>
  );
}

// ── 3. GlowButton ────────────────────────────────────────
// A button that glows on hover.
// Props:
//   onClick   – click handler
//   children  – button text
//   variant   – "primary" (filled cyan) | "outline" (transparent border)
export function GlowButton({ onClick, children, variant = "primary" }) {
  if (variant === "outline") {
    return (
      <button
        onClick={onClick}
        className="px-8 py-3 rounded-xl border border-cyan-500/30 text-cyan-400 font-semibold
                   hover:bg-cyan-500/10 hover:-translate-y-0.5 transition-all duration-200"
      >
        {children}
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-900
                 font-bold shadow-[0_8px_28px_rgba(34,211,238,0.35)]
                 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(34,211,238,0.5)]
                 transition-all duration-200"
    >
      {children}
    </button>
  );
}

// ── 4. Card ───────────────────────────────────────────────
// A dark card container — base for project cards, skill cards, etc.
// Props:
//   children    – card content
//   className   – extra Tailwind classes
//   hover       – bool: enable hover lift effect
export function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-[#07090f] border border-[#1a2540] rounded-2xl p-6
                  ${hover ? "transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-[0_20px_60px_rgba(34,211,238,0.1)]" : ""}
                  ${className}`}
    >
      {children}
    </div>
  );
}

// ── 5. Typewriter ─────────────────────────────────────────
// Animates through an array of words, typing and deleting.
// Props:
//   words – string[]  e.g. ["Kubernetes platforms", "secure pipelines"]
export function Typewriter({ words }) {
  const [index, setIndex]   = useState(0);
  const [text, setText]     = useState("");
  const [deleting, setDel]  = useState(false);

  useEffect(() => {
    const word  = words[index % words.length];
    const speed = deleting ? 40 : 85;

    const timer = setTimeout(() => {
      if (!deleting) {
        // Type forward
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) {
          setTimeout(() => setDel(true), 1100);
        }
      } else {
        // Delete backward
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDel(false);
          setIndex((i) => i + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="text-cyan-400">
      {text}
      {/* Blinking cursor */}
      <span className="animate-blink border-r-2 border-cyan-400 ml-0.5" />
    </span>
  );
}

// ── 6. useInView hook ────────────────────────────────────
// Returns [ref, isVisible].
// Attach ref to an element — isVisible turns true when it scrolls into view.
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  // threshold is a primitive passed once at call-site, safe to include
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold]);

  return [ref, visible];
}

// ── 7. useCountUp hook ───────────────────────────────────
// Counts from 0 to `target` when `active` becomes true.
export function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [active, target, duration]);

  return value;
}