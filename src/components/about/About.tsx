export default function About() {
  const skills = [
    "Python",
    "SQL",
    "Power BI",
    "Excel",
    "Networking",
    "CCNA",
    "Linux",
    "AI",
  ];

  return (
    <section
      id="about"
      className="relative max-w-7xl mx-auto px-6 py-24"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-cyan-400 uppercase tracking-[0.35em] text-sm mb-4">
          ABOUT ME
        </p>

        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Building Intelligent Solutions
        </h2>

        <p className="max-w-4xl mx-auto text-slate-400 text-lg leading-8">
          MCA Graduate specializing in Data Analytics, Artificial Intelligence,
          Networking, and Business Intelligence. Passionate about building
          intelligent applications, interactive dashboards, and AI-powered
          solutions that solve real-world business challenges.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr] gap-10">

        {/* Profile Card */}
        <div className="rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-10 shadow-[0_0_40px_rgba(0,212,255,0.08)]">

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold text-white">
              Professional Profile
            </h3>

            <span className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
              Open to Work
            </span>
          </div>

          <p className="text-slate-400 leading-8">
            I am an MCA graduate with practical experience in Networking,
            Telecom Operations, Data Analytics, Python, SQL, Power BI and AI.
            I enjoy transforming raw data into actionable insights through
            dashboards, automation and intelligent applications.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-3 mt-8">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition"
            >
              Connect With Me →
            </a>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

          <div className="rounded-2xl border border-cyan-500/20 bg-black/30 p-6">
            <h3 className="text-4xl font-bold text-cyan-400">MCA</h3>
            <p className="text-slate-400 mt-2">Post Graduate</p>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-black/30 p-6">
            <h3 className="text-3xl font-bold text-purple-400">CCNA | IBMS | AI DATA SCIENCE</h3>
            <p className="text-slate-400 mt-2">Certifications</p>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-black/30 p-6">
            <h3 className="text-4xl font-bold text-blue-400">4+</h3>
            <p className="text-slate-400 mt-2">Projects</p>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-black/30 p-6">
            <h3 className="text-4xl font-bold text-green-400">3+</h3>
            <p className="text-slate-400 mt-2">Years Experience</p>
          </div>

        </div>

      </div>
    </section>
  );
}