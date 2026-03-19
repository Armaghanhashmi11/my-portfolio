// ============================================================
//  components/TechTagStrip.jsx
//  A continuously scrolling strip of tech tags.
//  Props:
//    tags – string[]  list of technology names
// ============================================================

export default function TechTagStrip({ tags }) {
  // Double the array so the scroll loops seamlessly
  const doubled = [...tags, ...tags];

  return (
    <div className="bg-[#060910] border-y border-slate-900 py-3 overflow-hidden">
      {/* The inner div scrolls via CSS animation defined in index.css */}
      <div className="flex gap-3 animate-tagScroll w-max">
        {doubled.map((tag, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-mono text-xs px-4 py-1 rounded-full
                       border border-cyan-500/15 bg-cyan-500/7 text-cyan-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}