export default function SkillsRadar() {
  const skills = [
    { name: "Python", value: 90, x: 150, y: 35 },
    { name: "SQL", value: 85, x: 255, y: 95 },
    { name: "Power BI", value: 88, x: 255, y: 215 },
    { name: "Networking", value: 92, x: 150, y: 275 },
    { name: "AI", value: 80, x: 45, y: 215 },
    { name: "Linux", value: 75, x: 45, y: 95 },
  ];

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6">

      <h3 className="text-xl font-bold text-white mb-6">
        Skills Radar
      </h3>

      <div className="flex justify-center">

        <svg
          viewBox="0 0 300 300"
          className="w-72 h-72"
        >

          {/* Radar Grid */}

          <polygon
            points="150,30 250,90 250,210 150,270 50,210 50,90"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          <polygon
            points="150,60 225,105 225,195 150,240 75,195 75,105"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          <polygon
            points="150,90 200,120 200,180 150,210 100,180 100,120"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Axis */}

          <line x1="150" y1="30" x2="150" y2="270" stroke="#334155"/>
          <line x1="50" y1="90" x2="250" y2="210" stroke="#334155"/>
          <line x1="250" y1="90" x2="50" y2="210" stroke="#334155"/>

          {/* Data Polygon */}

          <polygon
            points="
              150,55
              225,108
              220,195
              150,245
              82,195
              92,110
            "
            fill="rgba(34,211,238,0.25)"
            stroke="#22d3ee"
            strokeWidth="3"
          />

          {/* Data Points */}

          <circle cx="150" cy="55" r="5" fill="#22d3ee"/>
          <circle cx="225" cy="108" r="5" fill="#22d3ee"/>
          <circle cx="220" cy="195" r="5" fill="#22d3ee"/>
          <circle cx="150" cy="245" r="5" fill="#22d3ee"/>
          <circle cx="82" cy="195" r="5" fill="#22d3ee"/>
          <circle cx="92" cy="110" r="5" fill="#22d3ee"/>

          {/* Labels */}

          {skills.map((skill) => (
            <g key={skill.name}>
              <text
                x={skill.x}
                y={skill.y}
                textAnchor="middle"
                fill="#E2E8F0"
                fontSize="13"
              >
                {skill.name}
              </text>

              <text
                x={skill.x}
                y={skill.y + 18}
                textAnchor="middle"
                fill="#22d3ee"
                fontSize="12"
              >
                {skill.value}%
              </text>
            </g>
          ))}

        </svg>

      </div>

    </div>
  );
}