import KPICards from "@/components/dashboard/KPICards";
import SkillsRadar from "@/components/dashboard/SkillsRadar";
import AIInsights from "@/components/dashboard/AIInsights";
import ProjectDistribution from "@/components/dashboard/ProjectDistribution";
import CircularSkillChart from "@/components/dashboard/CircularSkillChart";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-cyan-400">
          Analytics Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          AI-powered portfolio insights & performance overview
        </p>
      </div>

      {/* KPI SECTION */}
      <section className="mb-10">
        <KPICards />
      </section>

      {/* DASHBOARD GRID */}
      <section className="grid lg:grid-cols-2 gap-6">

        <div className="rounded-2xl border border-cyan-500/20 bg-black/40 p-5 backdrop-blur">
          <SkillsRadar />
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-black/40 p-5 backdrop-blur">
          <AIInsights />
        </div>

        <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-5 backdrop-blur">
          <ProjectDistribution />
        </div>

        <div className="rounded-2xl border border-green-500/20 bg-black/40 p-5 backdrop-blur">
          <CircularSkillChart />
        </div>

      </section>

    </main>
  );
}