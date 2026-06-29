export default function AITelecomAnalyticsPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <div className="inline-block px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm mb-4">
            AI • Telecom • Analytics
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            AI Telecom
            <span className="text-cyan-400"> Analytics Dashboard</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-3xl">
            AI-powered Telecom Analytics platform built using Python,
            Streamlit, Pandas and Plotly for monitoring telecom performance,
            customer activity, revenue trends and network health insights.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-16">
          <a
            href="https://ai-telecom-analytics.streamlit.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold"
          >
            🚀 Launch Dashboard
          </a>

          <a
            href="https://github.com/Arun1881/AI-Telecom-Analytics"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 transition font-semibold"
          >
            📂 GitHub Repository
          </a>
        </div>

        {/* Dashboard Preview */}
        <div className="mb-20">
          <div className="rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-lg p-6">
            <img
              src="/projects/telecom-analytics.png"
              alt="AI Telecom Analytics Dashboard"
              className="rounded-2xl w-full"
            />
          </div>
        </div>

        {/* Project Overview */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Project Overview
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-semibold mb-3">
                Telecom Intelligence
              </h3>

              <p className="text-gray-400">
                Analyze telecom customer activity, revenue generation,
                connection trends, disconnection patterns and service
                performance through an interactive dashboard.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-semibold mb-3">
                AI Analytics
              </h3>

              <p className="text-gray-400">
                Generate business insights using advanced analytics,
                visualizations and KPI monitoring to support telecom
                decision-making.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-cyan-400">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              "📡 Connection Analysis",
              "📴 Disconnection Analysis",
              "💰 Revenue Analytics",
              "📶 Signal Strength Monitoring",
              "⚠ Complaint Tracking",
              "🌍 Telecom Coverage Insights",
              "🤖 Customer Risk Detection",
              "📊 Executive Dashboard",
              "📈 Network Health Score"
            ].map((feature) => (
              <div
                key={feature}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition"
              >
                {feature}
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-cyan-400">
            Technology Stack
          </h2>

          <div className="flex flex-wrap gap-4">
            {[
              "Python",
              "Streamlit",
              "Pandas",
              "Plotly",
              "Machine Learning",
              "Excel",
              "Data Analytics"
            ].map((tech) => (
              <div
                key={tech}
                className="px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center py-16 border-t border-white/10">
          <h2 className="text-4xl font-bold mb-4">
            Explore the Live Dashboard
          </h2>

          <p className="text-gray-400 mb-8">
            View telecom analytics, KPI monitoring, customer insights and
            network intelligence in real time.
          </p>

          <a
            href="https://ai-telecom-analytics.streamlit.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold"
          >
            Launch Dashboard
          </a>
        </section>

      </div>
    </main>
  );
}