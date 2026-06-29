export default function AIInsights() {
  const strengths = [
    "Python",
    "Power BI",
    "Networking",
    "SQL",
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6">

      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />

      <div className="relative z-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">

          <div>
            <h3 className="text-xl font-bold text-white">
              AI Career Insights
            </h3>

            <p className="text-slate-400 text-sm">
              Portfolio Analysis
            </p>
          </div>

          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-2xl">
            🤖
          </div>

        </div>

        {/* Score */}

        <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-5 mb-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-slate-400 text-sm">
                Career Readiness
              </p>

              <h2 className="text-4xl font-bold text-green-400">
                91%
              </h2>

            </div>

            <div className="text-5xl">
              🚀
            </div>

          </div>

        </div>

        {/* Strengths */}

        <h4 className="text-white font-semibold mb-3">
          Top Strengths
        </h4>

        <div className="flex flex-wrap gap-2 mb-6">

          {strengths.map((skill) => (

            <span
              key={skill}
              className="px-3 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-sm"
            >
              {skill}
            </span>

          ))}

        </div>

        {/* AI Recommendation */}

        <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-4">

          <h4 className="text-purple-300 font-semibold mb-2">
            AI Recommendation
          </h4>

          <p className="text-slate-300 text-sm leading-6">
            Your portfolio demonstrates strong capabilities in
            Networking, Python and Data Analytics. Continue
            building Power BI dashboards and end-to-end AI
            analytics projects to strengthen your profile for
            Data Analyst and Business Intelligence roles.
          </p>

        </div>

      </div>

    </div>
  );
}