export default function SkillsSection() {
  const skills = [
    { name: "Python", level: 90 },
    { name: "Power BI", level: 90 },
    { name: "SQL", level: 85 },
    { name: "Excel", level: 90 },
    { name: "Data Analysis", level: 90 },
    { name: "Machine Learning", level: 80 },
    { name: "Networking", level: 85 },
    { name: "Linux", level: 75 },
  ];

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="mb-12">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-3">
          Expertise Matrix
        </p>

        <h2 className="text-5xl font-bold text-white">
          Technical Skills
        </h2>

        <p className="text-slate-400 mt-4 max-w-3xl">
          Core technologies and tools used across Data Analytics,
          AI Development, Network Engineering, and Business Intelligence.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-2xl border border-cyan-500/20 bg-black/30 backdrop-blur-xl p-6"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-semibold text-lg">
                {skill.name}
              </h3>

              <span className="text-cyan-400 font-bold">
                {skill.level}%
              </span>
            </div>

            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-1000"
                style={{
                  width: `${skill.level}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}