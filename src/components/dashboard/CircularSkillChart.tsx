export default function CircularSkillChart() {
  const percentage = 89;

  const radius = 65;
  const stroke = 10;

  const normalizedRadius = radius - stroke / 2;

  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference - (percentage / 100) * circumference;

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6">

      <h3 className="text-xl font-bold text-white mb-6">
        Skill Proficiency
      </h3>

      <div className="flex justify-center">

        <div className="relative w-44 h-44">

          <svg
            height="176"
            width="176"
            className="-rotate-90"
          >

            {/* Background Circle */}

            <circle
              stroke="#1e293b"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx="88"
              cy="88"
            />

            {/* Progress Circle */}

            <circle
              stroke="#22d3ee"
              fill="transparent"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              r={normalizedRadius}
              cx="88"
              cy="88"
              style={{
                transition: "stroke-dashoffset 1.2s ease",
              }}
            />

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <h2 className="text-5xl font-bold text-white">
              {percentage}%
            </h2>

            <p className="text-slate-400">
              Overall
            </p>

          </div>

        </div>

      </div>

      <div className="mt-6 flex justify-center">

        <div className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">

          <span className="text-green-400 font-semibold">
            ↑ Top Performing
          </span>

        </div>

      </div>

    </div>
  );
}