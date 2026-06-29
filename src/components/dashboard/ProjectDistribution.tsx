export default function ProjectDistribution() {
  const projects = [
    {
      title: "Data Analytics",
      value: 92,
      color: "#22d3ee",
    },
    {
      title: "AI / ML",
      value: 84,
      color: "#8b5cf6",
    },
    {
      title: "Dashboards",
      value: 90,
      color: "#3b82f6",
    },
    {
      title: "Networking",
      value: 95,
      color: "#22c55e",
    },
  ];

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6">

      <h3 className="text-xl font-bold text-white mb-6">
        Project Distribution
      </h3>

      <div className="grid grid-cols-2 gap-6">

        {projects.map((item) => {
          const radius = 38;
          const stroke = 8;

          const normalizedRadius = radius - stroke / 2;

          const circumference =
            normalizedRadius * 2 * Math.PI;

          const dashoffset =
            circumference -
            (item.value / 100) * circumference;

          return (

            <div
              key={item.title}
              className="flex flex-col items-center"
            >

              <div className="relative w-24 h-24">

                <svg
                  width="96"
                  height="96"
                  className="-rotate-90"
                >

                  <circle
                    stroke="#1e293b"
                    fill="transparent"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx="48"
                    cy="48"
                  />

                  <circle
                    stroke={item.color}
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashoffset}
                    r={normalizedRadius}
                    cx="48"
                    cy="48"
                  />

                </svg>

                <div className="absolute inset-0 flex items-center justify-center">

                  <span
                    className="font-bold text-lg"
                    style={{
                      color: item.color,
                    }}
                  >
                    {item.value}%
                  </span>

                </div>

              </div>

              <p className="text-slate-300 text-sm mt-3 text-center">
                {item.title}
              </p>

            </div>

          );
        })}

      </div>

    </div>
  );
}