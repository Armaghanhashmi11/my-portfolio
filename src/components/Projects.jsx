// ============================================================
//  components/Projects.jsx
//  Featured project cards with metrics.
//  Props:
//    projects – PROJECTS array from portfolioData
// ============================================================

import { useInView, Badge, SectionHeader } from "./UI";

// ── MetricChip ────────────────────────────────────────────
// Small stat chip inside a project card.
// Props:
//   label – string  e.g. "Uptime"
//   value – string  e.g. "99.9%"
//   color – string  Tailwind color name
function MetricChip({ label, value, color }) {
  const textColors = {
    cyan:    "text-cyan-400",
    violet:  "text-violet-400",
    emerald: "text-emerald-400",
    amber:   "text-amber-400",
  };

  return (
    <div className={`flex-1 rounded-xl p-2.5 text-center
                     bg-current/5 border border-current/10`}
         style={{ borderColor: "currentColor" }}>
      <div className={`font-mono font-bold text-sm ${textColors[color] ?? textColors.cyan}`}>
        {value}
      </div>
      <div className="text-slate-600 text-[10px] mt-0.5">{label}</div>
    </div>
  );
}

// ── ProjectCard ───────────────────────────────────────────
// One project card.
// Props:
//   project – single project object from PROJECTS
//   delay   – number (seconds) for fade-in stagger
function ProjectCard({ project, delay }) {
  const [ref, visible] = useInView();

  const borderColors = {
    cyan:    "hover:border-cyan-500/50    hover:shadow-[0_20px_60px_rgba(34,211,238,0.10)]",
    violet:  "hover:border-violet-500/50  hover:shadow-[0_20px_60px_rgba(167,139,250,0.10)]",
    emerald: "hover:border-emerald-500/50 hover:shadow-[0_20px_60px_rgba(52,211,153,0.10)]",
    amber:   "hover:border-amber-500/50   hover:shadow-[0_20px_60px_rgba(251,191,36,0.10)]",
  };

  const iconBg = {
    cyan:    "bg-cyan-500/10    border-cyan-500/20",
    violet:  "bg-violet-500/10  border-violet-500/20",
    emerald: "bg-emerald-500/10 border-emerald-500/20",
    amber:   "bg-amber-500/10   border-amber-500/20",
  };

  return (
    <div
      ref={ref}
      className={`bg-[#07090f] border border-[#1a2540] rounded-2xl p-6
                  flex flex-col gap-4 transition-all duration-300
                  hover:-translate-y-2
                  ${borderColors[project.accentColor] ?? borderColors.cyan}
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}`}
      style={{ transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s, border-color 0.3s, box-shadow 0.3s` }}
    >
      {/* Icon + title */}
      <div className="flex items-center gap-3">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl
                         border ${iconBg[project.accentColor] ?? iconBg.cyan}`}>
          {project.icon}
        </div>
        <h3 className="font-display font-bold text-slate-100 text-base leading-tight">
          {project.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>

      {/* Metrics row */}
      <div className="flex gap-2">
        {project.metrics.map((m) => (
          <MetricChip key={m.label} {...m} color={project.accentColor} />
        ))}
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge key={tag} color={project.accentColor}>{tag}</Badge>
        ))}
      </div>
    </div>
  );
}

// ── Projects (main export) ────────────────────────────────
export default function Projects({ projects }) {
  return (
    <section id="projects" className="py-24 px-6 md:px-14 bg-[#05080f]">
      <div className="max-w-6xl mx-auto">

        <SectionHeader
          label="WORK"
          title="Featured Projects"
          sub="Real-world infrastructure & DevOps solutions I have designed and shipped."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.1} />
          ))}
        </div>

      </div>
    </section>
  );
}