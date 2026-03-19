// ============================================================
//  components/Navbar.jsx
//  Space-themed navbar matching the new hero.
// ============================================================

import { useState, useEffect } from "react";

export default function Navbar({ links, active, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between
                     px-6 md:px-14 transition-all duration-400
                     ${scrolled
                       ? "bg-[#0a0a2e]/90 backdrop-blur-xl border-b border-violet-500/20"
                       : "bg-transparent"}`}>

      {/* Logo */}
      <div className="font-display font-extrabold text-lg tracking-tight"
           style={{ background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        Armaghan
      </div>

      {/* Links */}
      <div className="hidden md:flex items-center gap-6">
        {links.map((name) => (
          <button key={name} onClick={() => onNavigate(name)}
            className={`text-sm font-medium pb-0.5 border-b-[1.5px] transition-all duration-200
                        hover:text-white
                        ${active === name
                          ? "text-white border-violet-400"
                          : "text-slate-400 border-transparent"}`}>
            {name}
          </button>
        ))}

        {/* Social icons */}
        <div className="flex items-center gap-2 ml-2">
          {[
            { icon: "🐙", href: "https://github.com/Armaghanhashmi11" },
            { icon: "💼", href: "https://linkedin.com/in/armaghan-hashmi87" },
          ].map(({ icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer"
               className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center
                          text-sm hover:border-violet-400 hover:bg-violet-500/20 transition-all duration-200">
              {icon}
            </a>
          ))}
        </div>

        {/* CV download */}
        <a href="/resume.pdf" download="Armaghan_Hashmi_CV.pdf"
           className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold text-white
                      border border-violet-400/40 hover:bg-violet-500/20 hover:-translate-y-0.5
                      transition-all duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          CV
        </a>

        {/* Let's Connect CTA */}
        <button onClick={() => onNavigate("Contact")}
          className="px-5 py-2 rounded-lg font-bold text-sm text-white
                     hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(99,102,241,0.5)]
                     transition-all duration-200"
          style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
          Let's Connect
        </button>
      </div>
    </nav>
  );
}