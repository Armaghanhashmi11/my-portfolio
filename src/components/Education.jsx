// ============================================================
//  components/Education.jsx
//  Education cards — now shows degree subjects too.
//  Props:
//    education – EDUCATION array from portfolioData
// ============================================================

import { useInView, SectionHeader } from "./UI";

function EduCard({ degree, school, note, subjects, icon, accentColor, delay }) {
  const [ref, visible] = useInView();

  const topBorder = { cyan: "border-t-cyan-400", violet: "border-t-violet-400" };
  const schoolColor = { cyan: "text-cyan-400",   violet: "text-violet-400"     };

  return (
    <div
      ref={ref}
      className={`bg-[#07090f] border border-[#1a2540] border-t-2 rounded-2xl p-7
                  transition-all duration-500
                  ${topBorder[accentColor] ?? "border-t-cyan-400"}
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: delay }}
    >
      <div className="text-3xl mb-4">{icon}</div>

      <h3 className="font-display font-bold text-slate-100 text-base mb-1 leading-snug">
        {degree}
      </h3>

      <p className={`font-semibold text-sm mb-1 ${schoolColor[accentColor] ?? "text-cyan-400"}`}>
        {school}
      </p>

      <p className="font-mono text-xs text-slate-600 mb-3">{note}</p>

      {/* Major subjects */}
      {subjects && (
        <p className="text-slate-600 text-xs leading-relaxed border-t border-slate-900 pt-3">
          {subjects}
        </p>
      )}
    </div>
  );
}

export default function Education({ education }) {
  return (
    <section id="education" className="py-24 px-6 md:px-14 bg-[#05080f]">
      <div className="max-w-3xl mx-auto">
        <SectionHeader label="ACADEMIC" title="Education" center />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {education.map((ed, i) => (
            <EduCard key={ed.degree} {...ed} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}