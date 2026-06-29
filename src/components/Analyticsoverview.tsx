export default function AnalyticsOverview() {
  const stats = [
    {
      label: "Performance",
      value: "87%",
      color: "text-cyan-400",
    },
    {
      label: "Data Insights",
      value: "1,245",
      color: "text-blue-400",
    },
    {
      label: "Projects",
      value: "2",
      color: "text-purple-400",
    },
    {
      label: "Accuracy",
      value: "94%",
      color: "text-green-400",
    },
  ];

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6">
      
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">
          Analytics Overview
        </h3>

        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400">
            LIVE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-4"
          >
            <p className="text-slate-400 text-sm mb-2">
              {stat.label}
            </p>

            <h4 className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </h4>
          </div>
        ))}

      </div>
    </div>
  );
}