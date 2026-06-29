import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Skills from "../components/skills/Skills";
import Projects from "../components/projects/Projects";
import Experience from "../components/experience/Experience";
import Certifications from "../components/certifications/Certifications";
import Contact from "../components/contact/Contact";

import KPICards from "@/components/dashboard/KPICards";
import SkillsRadar from "@/components/dashboard/SkillsRadar";
import AIInsights from "@/components/dashboard/AIInsights";

export default function Home() {
  return (
    <main className="bg-[#05070d] text-white min-h-screen">

      <Navbar />
      <Hero />
      <About />

      {/* =============================== */}
      {/* DASHBOARD SECTION (FIXED + COMPACT) */}
      {/* =============================== */}

      <section id="dashboard" className="px-6 py-10 max-w-7xl mx-auto">

        {/* DASHBOARD TITLE */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-cyan-400">
            Dashboard
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Analytics overview of skills & performance
          </p>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-4">

          {/* LEFT SIDE - SKILLS */}
          <div className="rounded-xl border border-cyan-500/20 bg-black/40 p-3 scale-[0.88] origin-top">
            <Skills />
          </div>

          {/* RIGHT SIDE - DASHBOARD */}
          <div className="rounded-xl border border-purple-500/20 bg-black/40 p-3 space-y-4 scale-[0.88] origin-top">

            {/* KPI CARDS */}
            <KPICards />

            {/* SKILLS RADAR */}
            <div className="h-[380px] overflow-hidden">
              <SkillsRadar />
            </div>

            {/* AI INSIGHTS (MOVED SLIGHTLY DOWN) */}
            <div className="mt-4 h-[200px] overflow-hidden">
              <AIInsights />
            </div>

          </div>

        </div>
      </section>

      {/* =============================== */}
      {/* PROJECTS */}
      {/* =============================== */}

      <section className="px-6 py-10 scale-[0.95]">
        <Projects />
      </section>

      {/* =============================== */}
      {/* EXPERIENCE */}
      {/* =============================== */}

      <section className="px-6 py-8 scale-[0.90] opacity-90">
        <Experience />
      </section>

      {/* =============================== */}
      {/* CERTIFICATIONS */}
      {/* =============================== */}

      <section className="px-6 py-8 scale-[0.90]">
        <Certifications />
      </section>

      {/* =============================== */}
      {/* CONTACT */}
      {/* =============================== */}

      <section className="px-6 py-10">
        <Contact />
      </section>

    </main>
  );
}