// ============================================================
//  components/Skills.jsx
//  Animated skill bars, grouped by category.
//  Props:
//    skills         – SKILLS array
//    categoryColors – CATEGORY_COLORS object
//    techTags       – TECH_TAGS string array (scrolling strip)
// ============================================================

import { SectionHeader, useInView } from "./UI";

// ── SkillBar ──────────────────────────────────────────────
// One animated skill bar row.
// Props:
//   name     – skill name string
//   level    – number 0-100
//   category – string (used to look up color)
//   colors   – color object { text, bar, dot }
//   active   – bool: start fill animation
//   delay    – string: CSS transition delay e.g. "0.2s"
function SkillBar({ name, level, category, colors, active, delay }) {
  return (
    <div className="mb-4">
      {/* Label row */}
      <div className="flex justify-between mb-1.5">
        <span className="font-mono text-xs text-slate-400">{name}</span>
        <span className={`font-mono text-xs ${colors.text}`}>{level}%</span>
      </div>

      {/* Track */}
      <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
        {/* Filled bar — width animates from 0 to level% */}
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colors.bar}
                      shadow-[0_0_8px_currentColor] transition-all duration-[1100ms] ease-out`}
          style={{
            width: active ? `${level}%` : "0%",
            transitionDelay: delay,
          }}
        />
      </div>
    </div>
  );
}

// ── CategoryLegend ────────────────────────────────────────
// Small coloured dot + label, shown below the bars.
function CategoryLegend({ label, dotClass }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-slate-600">
      <span className={`w-2 h-2 rounded-sm ${dotClass}`} />
      {label}
    </div>
  );
}

// ── Skills (main export) ──────────────────────────────────
export default function Skills({ skills, categoryColors, techTags }) {
  const [ref, visible] = useInView(0.1);

  return (
    <section id="skills" className="py-24 px-6 md:px-14 bg-[#060910]">
      <div className="max-w-6xl mx-auto">

        <SectionHeader
          label="EXPERTISE"
          title="Technical Skills"
          sub="Proficiency based on hands-on production experience across 3+ years."
          center
        />

        {/* Skill bars grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12"
        >
          {skills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              category={skill.category}
              colors={categoryColors[skill.category]}
              active={visible}
              delay={`${i * 0.07}s`}
            />
          ))}
        </div>

        {/* Category colour legend */}
        <div className="flex flex-wrap gap-4 mt-10 justify-center">
          {Object.entries(categoryColors).map(([cat, c]) => (
            <CategoryLegend key={cat} label={cat} dotClass={c.dot} />
          ))}
        </div>

      </div>
    </section>
  );
}