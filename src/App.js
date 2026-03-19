// ============================================================
//  App.js  –  THE MAIN FILE
//
//  This file only does 3 things:
//    1. Imports all data from portfolioData.js
//    2. Imports all section components
//    3. Renders them in order, passing data as props
//
//  To edit content  → change portfolioData.js
//  To edit a section → change the matching component file
// ============================================================

import { useState } from "react";

// ── Data (all your personal info) ─────────────────────────
import {
  ME,
  NAV_LINKS,
  TYPEWRITER_WORDS,
  TECH_TAGS,
  STATS,
  SKILLS,
  CATEGORY_COLORS,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  CONTACT_ITEMS,
} from "./data/portfolioData";

// ── Section components ─────────────────────────────────────
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import TechTagStrip  from "./components/TechTagStrip";
import About         from "./components/About";
import Skills        from "./components/Skills";
import Projects      from "./components/Projects";
import Experience    from "./components/Experience";
import Education     from "./components/Education";
import Contact       from "./components/Contact";
import Footer        from "./components/Footer";

export default function App() {
  // Track which nav section is active (highlights the nav link)
  const [activeSection, setActiveSection] = useState("Home");

  // Smoothly scroll to a section and mark it active
  const navigateTo = (sectionName) => {
    document
      .getElementById(sectionName.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionName);
  };

  return (
    // Dark background for the whole page
    <div className="bg-[#05080f] text-slate-200 min-h-screen overflow-x-hidden">

      {/* ── Fixed navigation bar ── */}
      <Navbar
        links={NAV_LINKS}
        active={activeSection}
        onNavigate={navigateTo}
      />

      {/* ── Hero / landing section ── */}
      <Hero
        me={ME}
        words={TYPEWRITER_WORDS}
        onNavigate={navigateTo}
      />

      {/* ── Scrolling tech tags strip ── */}
      <TechTagStrip tags={TECH_TAGS} />

      {/* ── About me + stats + certs ── */}
      <About
        me={ME}
        stats={STATS}
        certifications={CERTIFICATIONS}
      />

      {/* ── Skill bars ── */}
      <Skills
        skills={SKILLS}
        categoryColors={CATEGORY_COLORS}
        techTags={TECH_TAGS}
      />

      {/* ── Featured projects ── */}
      <Projects projects={PROJECTS} />

      {/* ── Work timeline ── */}
      <Experience experience={EXPERIENCE} />

      {/* ── Education cards ── */}
      <Education education={EDUCATION} />

      {/* ── Contact section ── */}
      <Contact
        contactItems={CONTACT_ITEMS}
        email={ME.email}
      />

      {/* ── Footer ── */}
      <Footer name={ME.name} />

    </div>
  );
}
