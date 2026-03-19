// ============================================================
//  components/Experience.jsx
//  Timeline-style work experience section.
//  Props:
//    experience – EXPERIENCE array from portfolioData
// ============================================================

import { useInView, SectionHeader } from "./UI";

const dotColors = {
  cyan:    "bg-cyan-400    shadow-[0_0_14px_rgba(34,211,238,0.7)]",
  violet:  "bg-violet-400  shadow-[0_0_14px_rgba(167,139,250,0.7)]",
  emerald: "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.7)]",
  amber:   "bg-amber-400   shadow-[0_0_14px_rgba(251,191,36,0.7)]",
};

const periodColors = {
  cyan:    "text-cyan-400    bg-cyan-500/10    border-cyan-500/25",
  violet:  "text-violet-400  bg-violet-500/10  border-violet-500/25",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  amber:   "text-amber-400   bg-amber-500/10   border-amber-500/25",
};

const companyColors = {
  cyan:    "text-cyan-400",
  violet:  "text-violet-400",
  emerald: "text-emerald-400",
  amber:   "text-amber-400",
};

const bulletColors = {
  cyan:    "text-cyan-400",
  violet:  "text-violet-400",
  emerald: "text-emerald-400",
  amber:   "text-amber-400",
};

// ── ExperienceCard ────────────────────────────────────────
function ExperienceCard({ job, index }) {
  const [ref, visible] = useInView();
  const c = job.accentColor;

  return (
    <div
      ref={ref}
      className={`ml-12 mb-7 relative bg-[#07090f] border border-[#1a2540] rounded-2xl p-6
                  transition-all duration-500 hover:translate-x-1.5
                  ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(34,211,238,0.3)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1a2540")}
    >
      {/* Glowing timeline dot */}
      <div className={`absolute -left-[2.55rem] top-5 w-4 h-4 rounded-full border-2 border-[#05080f]
                       ${dotColors[c] ?? dotColors.cyan}`} />

      {/* Header */}
      <div className="flex flex-wrap justify-between gap-2 mb-1">
        <div>
          <h3 className="font-display font-bold text-slate-100 text-lg leading-tight">
            {job.role}
          </h3>
          <span className={`text-sm font-semibold ${companyColors[c]}`}>
            {job.company}
          </span>
          {/* Location */}
          {job.location && (
            <p className="font-mono text-xs text-slate-700 mt-0.5">{job.location}</p>
          )}
        </div>

        {/* Period badge */}
        <span className={`font-mono text-xs px-3 py-1 rounded-lg border self-start
                          ${periodColors[c] ?? periodColors.cyan}`}>
          {job.period}
        </span>
      </div>

      {/* Bullet points */}
      <ul className="flex flex-col gap-2 mt-3">
        {job.bullets.map((bullet, i) => (
          <li key={i} className="flex gap-2.5 items-start text-sm text-slate-500 leading-relaxed">
            <span className={`text-[8px] mt-1.5 flex-shrink-0 ${bulletColors[c]}`}>◆</span>
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Experience (main export) ──────────────────────────────
export default function Experience({ experience }) {
  return (
    <section id="experience" className="py-24 px-6 md:px-14 bg-[#060910]">
      <div className="max-w-3xl mx-auto">
        <SectionHeader label="CAREER" title="Professional Experience" />

        <div className="relative">
          {/* Vertical gradient line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-0.5
                          bg-gradient-to-b from-amber-400 via-cyan-400 via-violet-400 to-transparent" />

          {experience.map((job, i) => (
            <ExperienceCard key={job.role + job.period} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}