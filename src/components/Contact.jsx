// ============================================================
//  components/Contact.jsx
//  Contact section — cards, CTA, and Download CV button.
//  Props:
//    contactItems – CONTACT_ITEMS array
//    email        – string (for copy to clipboard)
// ============================================================

import { useState } from "react";
import { useInView, SectionHeader, GlowButton } from "./UI";

// ── ContactCard ───────────────────────────────────────────
function ContactCard({ icon, label, value, href, delay }) {
  const [ref, visible] = useInView();

  const inner = (
    <div
      ref={ref}
      className={`flex items-center gap-3 bg-[#07090f] border border-[#1a2540] rounded-xl
                  p-4 transition-all duration-300
                  ${href
                    ? "hover:border-cyan-500/40 hover:bg-[#0a1020] cursor-pointer"
                    : "cursor-default"
                  }
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
      style={{ transitionDelay: delay }}
    >
      {/* Icon box */}
      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/15
                      flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>
      {/* Text */}
      <div className="overflow-hidden">
        <div className="font-mono text-[10px] text-slate-700 mb-0.5 uppercase tracking-wider">
          {label}
        </div>
        <div className="text-slate-400 text-sm truncate">{value}</div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  }
  return inner;
}

// ── Contact (main export) ─────────────────────────────────
export default function Contact({ contactItems, email }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-14 bg-[#060910]">
      <div className="max-w-2xl mx-auto text-center">

        <SectionHeader
          label="LET'S TALK"
          title="Get In Touch"
          sub="Open to DevOps & Cloud Engineering roles in Germany and remotely. I reply within 24 hours."
          center
        />

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 text-left">
          {contactItems.map((item, i) => (
            <ContactCard key={item.label} {...item} delay={`${i * 0.07}s`} />
          ))}
        </div>

        {/* ── Download CV card ── */}
        <div className="mt-6 flex items-center justify-between gap-4
                        bg-[#07090f] border border-cyan-500/20 rounded-2xl p-5">
          <div className="text-left">
            <p className="text-slate-200 font-semibold text-sm">📄 Download My Resume</p>
            <p className="text-slate-600 text-xs mt-0.5 font-mono">
              Armaghan_Hashmi_CV.pdf · DevOps Engineer
            </p>
          </div>
          <a
            href="/Resume.pdf"
            download="Armaghan_Hashmi_CV.pdf"
            className="flex-shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-xl
                       bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-900
                       font-bold text-sm shadow-[0_6px_24px_rgba(34,211,238,0.3)]
                       hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(34,211,238,0.5)]
                       transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download CV
          </a>
        </div>

        {/* CTA box */}
        <div className="mt-5 rounded-2xl border border-cyan-500/20
                        bg-gradient-to-br from-cyan-500/8 to-violet-500/8 p-8">
          <p className="text-slate-500 text-sm leading-[1.9] mb-6">
            Ready to take your infrastructure to the next level? Whether it's a full K8s
            migration, a zero-trust CI/CD setup, or a cost-optimised multi-region AWS
            architecture — I'm your engineer.
          </p>
          <GlowButton onClick={copyEmail}>
            {copied ? "✓ Email Copied!" : "📋 Copy Email & Reach Out"}
          </GlowButton>
        </div>

      </div>
    </section>
  );
}