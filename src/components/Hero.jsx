// ============================================================
//  components/Hero.jsx
//  Space-themed hero — animated astronaut, rocket, planets, stars
//  Props:
//    me         – ME object from portfolioData
//    words      – string[] for typewriter
//    onNavigate – fn(sectionName)
// ============================================================

import { useEffect, useRef } from "react";
import { Typewriter } from "./UI";

// ── Starfield Canvas ──────────────────────────────────────
function Starfield() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let W = (c.width = c.offsetWidth);
    let H = (c.height = c.offsetHeight);

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.4 + 0.1,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      stars.forEach((s) => {
        s.alpha += s.speed * 0.02;
        const a = Math.abs(Math.sin(s.alpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a * 0.85})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ── SVG Rocket ────────────────────────────────────────────
function Rocket() {
  return (
    <div className="absolute animate-rocketFly pointer-events-none"
         style={{ top: "8%", right: "18%", width: 110 }}>
      <svg viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <ellipse cx="50" cy="90" rx="22" ry="55" fill="url(#rocketGrad)" />
        {/* Nose */}
        <ellipse cx="50" cy="38" rx="22" ry="30" fill="#f97316" />
        <ellipse cx="50" cy="30" rx="14" ry="22" fill="#fb923c" />
        {/* Window */}
        <circle cx="50" cy="88" r="11" fill="#0ea5e9" opacity="0.9" />
        <circle cx="50" cy="88" r="7"  fill="#38bdf8" opacity="0.7" />
        {/* Left fin */}
        <polygon points="28,130 10,160 28,150" fill="#c2410c" />
        {/* Right fin */}
        <polygon points="72,130 90,160 72,150" fill="#c2410c" />
        {/* Flame */}
        <ellipse cx="50" cy="155" rx="10" ry="18" fill="#fbbf24" opacity="0.9" className="animate-flame" />
        <ellipse cx="50" cy="162" rx="6"  ry="12" fill="#f87171" opacity="0.8" className="animate-flame2" />
        <defs>
          <linearGradient id="rocketGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ── SVG Astronaut ─────────────────────────────────────────
function Astronaut({ className, style }) {
  return (
    <div className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg">
        {/* Suit body */}
        <ellipse cx="60" cy="100" rx="32" ry="38" fill="#e2e8f0" />
        {/* Helmet */}
        <circle cx="60" cy="52" r="28" fill="#cbd5e1" />
        {/* Visor */}
        <ellipse cx="60" cy="52" rx="18" ry="16" fill="url(#visorGrad)" opacity="0.95" />
        <ellipse cx="55" cy="46" rx="6"  ry="5"  fill="white" opacity="0.35" />
        {/* Left arm */}
        <ellipse cx="25" cy="100" rx="10" ry="22" fill="#cbd5e1" transform="rotate(-20 25 100)" />
        <circle  cx="17" cy="120" r="9"  fill="#94a3b8" />
        {/* Right arm */}
        <ellipse cx="95" cy="100" rx="10" ry="22" fill="#cbd5e1" transform="rotate(20 95 100)" />
        <circle  cx="103" cy="120" r="9" fill="#94a3b8" />
        {/* Left leg */}
        <ellipse cx="45" cy="140" rx="10" ry="18" fill="#cbd5e1" />
        <ellipse cx="43" cy="156" rx="12" ry="6"  fill="#94a3b8" />
        {/* Right leg */}
        <ellipse cx="75" cy="140" rx="10" ry="18" fill="#cbd5e1" />
        <ellipse cx="77" cy="156" rx="12" ry="6"  fill="#94a3b8" />
        {/* Chest badge */}
        <rect x="50" y="92" width="20" height="14" rx="3" fill="#0ea5e9" opacity="0.8" />
        <rect x="53" y="95" width="14" height="2"  rx="1" fill="white" opacity="0.7" />
        <rect x="53" y="99" width="10" height="2"  rx="1" fill="white" opacity="0.5" />
        <defs>
          <linearGradient id="visorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ── SVG Planet ────────────────────────────────────────────
function Planet({ size, color1, color2, ringColor, hasRing, className, style }) {
  const id = `pg${color1.replace("#", "")}`;
  return (
    <div className={`pointer-events-none ${className}`} style={{ width: size, height: size, ...style }}>
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" overflow="visible">
        {hasRing && (
          <ellipse cx="50" cy="50" rx="70" ry="14"
                   fill="none" stroke={ringColor} strokeWidth="8" opacity="0.6" />
        )}
        <circle cx="50" cy="50" r="42" fill={`url(#${id})`} />
        {/* Surface shading */}
        <ellipse cx="38" cy="38" rx="14" ry="10" fill="white" opacity="0.12" />
        <defs>
          <radialGradient id={id} cx="35%" cy="35%" r="65%">
            <stop offset="0%"   stopColor={color1} />
            <stop offset="100%" stopColor={color2} />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────
export default function Hero({ me, words, onNavigate }) {

  return (
    <section id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-14 pt-20"
      style={{ background: "linear-gradient(135deg, #0d0221 0%, #0a0a2e 30%, #0f0c3d 60%, #1a0533 100%)" }}>

      {/* Twinkling starfield */}
      <Starfield />

      {/* ── Space objects ── */}

      {/* Big purple planet top-right */}
      <Planet size={220} color1="#c084fc" color2="#7e22ce"
              ringColor="#e879f9" hasRing={false}
              className="absolute animate-floatSlow"
              style={{ top: "-4%", right: "3%", opacity: 0.9 }} />

      {/* Pink/magenta planet mid-right */}
      <Planet size={130} color1="#f0abfc" color2="#a21caf"
              ringColor="#f0abfc" hasRing={false}
              className="absolute animate-floatMed"
              style={{ top: "20%", right: "28%", opacity: 0.85 }} />

      {/* Blue planet with ring lower-right */}
      <Planet size={170} color1="#38bdf8" color2="#0369a1"
              ringColor="#7dd3fc" hasRing={true}
              className="absolute animate-floatSlow"
              style={{ bottom: "5%", right: "8%", opacity: 0.9 }} />

      {/* Small teal planet left */}
      <Planet size={80} color1="#2dd4bf" color2="#0f766e"
              ringColor="" hasRing={false}
              className="absolute animate-floatMed"
              style={{ top: "55%", left: "2%", opacity: 0.7 }} />

      {/* Rocket */}
      <Rocket />

      {/* Astronaut 1 — floating right side */}
      <Astronaut
        className="absolute animate-astronaut1"
        style={{ width: 130, top: "42%", right: "12%", filter: "drop-shadow(0 0 18px rgba(56,189,248,0.6))" }}
      />

      {/* Astronaut 2 — smaller, flipped, different position */}
      <Astronaut
        className="absolute animate-astronaut2"
        style={{ width: 90, top: "65%", right: "35%",
                 transform: "scaleX(-1) rotate(-25deg)",
                 filter: "drop-shadow(0 0 12px rgba(167,139,250,0.5))" }}
      />

      {/* Shooting star streaks */}
      <div className="absolute animate-shootingStar1"
           style={{ top: "25%", left: "-5%", width: 120, height: 2,
                    background: "linear-gradient(90deg, transparent, white, transparent)",
                    borderRadius: 2 }} />
      <div className="absolute animate-shootingStar2"
           style={{ top: "60%", left: "-5%", width: 80, height: 1.5,
                    background: "linear-gradient(90deg, transparent, #7dd3fc, transparent)",
                    borderRadius: 2 }} />

      {/* ── Left: Text content ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="max-w-xl">

          {/* Open to work badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
                          border border-emerald-400/40 bg-emerald-500/15
                          backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-emerald-300 tracking-widest">
              OPEN TO WORK · Mannheim, Germany
            </span>
          </div>

          

          {/* Name heading */}
          <h1 className="font-display font-extrabold leading-tight text-white mb-3">
            <span className="block" style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", color: "#e2e8f0" }}>
              Hi! I'm
            </span>
            <span className="block" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              <span style={{
                background: "linear-gradient(135deg, #a78bfa, #38bdf8, #a78bfa)",
                backgroundSize: "200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {me.name}
              </span>
            </span>
          </h1>

          {/* Typewriter */}
          <p className="text-slate-300 mb-2" style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)" }}>
            I build <Typewriter words={words} />
          </p>

          {/* Title */}
          <p className="font-mono text-xs mb-5 tracking-wide" style={{ color: "#7c3aed" }}>
            {me.title}
          </p>

          {/* Bio */}
          <p className="text-slate-300 text-sm leading-[1.9] max-w-lg mb-8" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>
            {me.about}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={() => onNavigate("Contact")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-white
                         hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(99,102,241,0.5)]
                         transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)" }}>
              Let's Connect →
            </button>
            <button onClick={() => onNavigate("Projects")}
              className="px-7 py-3 rounded-xl font-semibold text-sm text-white
                         border border-white/20 backdrop-blur-sm
                         hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200">
              View Projects
            </button>
            {/* Download Resume — prominent like old site */}
          <button>
            <a href="/Resume.pdf" download="Armaghan_Hashmi_CV.pdf"
               className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm
                          text-white border border-violet-400/50
                          hover:-translate-y-0.5 transition-all duration-200"
               style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                   viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
              </svg>
              Get My Resume
            </a>
          </button>
          </div>

          {/* Social links */}
          <div className="flex gap-4 mb-4">
            {[
              { icon: "🐙", label: "GitHub",   href: me.github   },
              { icon: "💼", label: "LinkedIn", href: me.linkedin },
              { icon: "🌐", label: "Portfolio", href: me.portfolio },
            ].map(({ icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                 className="flex items-center gap-1.5 text-xs text-slate-400
                            hover:text-white transition-colors duration-200">
                {icon} {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
           style={{ background: "linear-gradient(to bottom, transparent, #05080f)" }} />
    </section>
  );
} 