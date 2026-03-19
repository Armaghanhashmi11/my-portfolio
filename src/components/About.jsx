// ============================================================
//  components/About.jsx
//  About me section with stats counters and certifications.
//  Props:
//    me             – ME object
//    stats          – STATS array
//    certifications – CERTIFICATIONS array
// ============================================================

import { SectionHeader, useInView, useCountUp } from "./UI";

// ── StatCard ──────────────────────────────────────────────
// Animates a number counting up when it scrolls into view.
// Props:
//   label  – string  e.g. "Years Experience"
//   value  – number  e.g. 4
//   suffix – string  e.g. "+"
//   active – bool    starts the count-up animation
function StatCard({ label, value, suffix, active }) {
  const count = useCountUp(value, active);

  return (
    <div className="rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-4 text-center">
      <div className="font-display text-2xl font-extrabold text-cyan-400 leading-none whitespace-nowrap">
        {count}{suffix}
      </div>
      <div className="text-slate-600 text-xs mt-1.5 tracking-wide leading-tight">{label}</div>
    </div>
  );
}

// ── CertRow ───────────────────────────────────────────────
// One row in the certifications list.
// Props:
//   name   – string  certificate name
//   status – string  "In Progress" | "Planned"
//   color  – string  Tailwind classes for color
function CertRow({ name, status, color }) {
  return (
    <div className="flex justify-between items-center py-2.5 border-b border-slate-900/80">
      <span className="text-slate-500 text-sm">{name}</span>
      <span className={`font-mono text-xs px-3 py-1 rounded-full ${color}`}>
        {status}
      </span>
    </div>
  );
}

// ── About (main export) ───────────────────────────────────
export default function About({ me, stats, certifications }) {
  // Trigger stat count-up when this section scrolls into view
  const [statsRef, statsVisible] = useInView(0.2);

  return (
    <section id="about" className="py-24 px-6 md:px-14 bg-[#05080f]">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-wrap gap-16 items-start">

          {/* ── Left: Bio text ── */}
          <div className="flex-1 min-w-[300px]">
            <SectionHeader
              label="WHO I AM"
              title="About Me"
              sub="Driven by a passion for infrastructure as code and cloud-native systems."
            />

            <p className="text-slate-500 text-sm leading-[1.9] mb-4">{me.about}</p>
            <p className="text-slate-500 text-sm leading-[1.9] mb-8">{me.aboutExtra}</p>

            {/* Info chips */}
            <div className="flex flex-col gap-2">
              {[
                ["📍", me.location],
                ["📧", me.email],
                ["🎓", "M.Sc. TU Ilmenau (Final Semester)"],
                ["🗣️", "English · German (learning)"],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3 font-mono text-xs text-slate-600">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Stats + Certs ── */}
          <div className="flex-1 min-w-[300px]" ref={statsRef}>

            {/* Stat counters — 2x2 grid so nothing overflows */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} active={statsVisible} />
              ))}
            </div>

            {/* Certifications card */}
            <div className="rounded-2xl border border-[#1a2540] bg-[#07090f] p-6">
              <p className="font-mono text-xs text-slate-700 tracking-[3px] uppercase mb-4">
                Certifications &amp; Learning
              </p>
              {certifications.map((cert) => (
                <CertRow key={cert.name} {...cert} />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}