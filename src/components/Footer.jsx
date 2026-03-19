// ============================================================
//  components/Footer.jsx
//  Simple footer.
//  Props:
//    name – your full name string
// ============================================================

export default function Footer({ name }) {
  return (
    <footer className="border-t border-slate-900 py-7 text-center
                       font-mono text-xs text-slate-800">
      <span className="text-cyan-400">&lt;</span>
      {" "}{name} · Cloud / DevOps Engineer{" "}
      <span className="text-cyan-400">/&gt;</span>
      
    </footer>
  );
}