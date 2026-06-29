export default function Experience() {
  const experiences = [
    {
      company: "BSNL",
      role: "Apprenticeship Trainee",
      period: "Professional Experience",
      skills: [
        "Network Administration",
        "Technical Support",
        "Telecom Operations",
      ],
      points: [
        "Network administration and support activities.",
        "Billing management system operations and monitoring.",
        "Customer support and service request handling.",
        "Fault analysis and troubleshooting of telecom services.",
        "Connection and disconnection management processes.",
        "Telecom service monitoring, reporting, and documentation.",
      ],
    },

    {
      company: "Data Analytics",
      role: "Data Analyst Internship Projects",
      period: "Analytics Experience",
      skills: [
        "Python",
        "Power BI",
        "SQL",
        "Excel",
      ],
      points: [
        "Performed data cleaning, transformation, and analysis using Python and Excel.",
        "Developed interactive Power BI dashboards for business reporting.",
        "Created KPI tracking and performance monitoring solutions.",
        "Generated insights from large datasets to support decision-making.",
        "Worked with SQL queries for data extraction and analysis.",
        "Applied data visualization techniques to communicate findings effectively.",
      ],
    },

    {
      company: "Building Management & ELV Systems",
      role: "ELV Systems Installation & Support",
      period: "Professional Site Experience",
      skills: [
        "Building Management Systems (BMS)",
        "CCTV Surveillance",
        "Fire Alarm Systems",
        "Public Address Systems",
        "Network Cabling",
        "System Commissioning",
      ],
      points: [
        "Executed installation, configuration, and commissioning of Building Management Systems (BMS).",
        "Implemented CCTV surveillance infrastructure including cameras, NVR/DVR systems, and monitoring stations.",
        "Installed and maintained Fire Alarm Detection Systems for commercial and hospitality environments.",
        "Configured Public Address (PA) systems for operational and emergency communication requirements.",
        "Performed testing, troubleshooting, preventive maintenance, and system optimization activities.",
        "Contributed to large-scale projects including KIMS Hospital, Lulu Mall Thiruvananthapuram, Olivia Five-Star Hotel, and Kumarakom Resort.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="mb-14">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-3">
          Experience
        </p>

        <h2 className="text-5xl font-bold text-white">
          Professional Journey
        </h2>
      </div>

      <div className="space-y-8">
        {experiences.map((exp) => (
          <div
            key={exp.company + exp.role}
            className="rounded-3xl border border-cyan-500/20 bg-black/30 backdrop-blur-xl p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white">
                  {exp.company}
                </h3>

                <p className="text-cyan-400 text-lg mt-2">
                  {exp.role}
                </p>

                <p className="text-slate-500 mt-1">
                  {exp.period}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <ul className="space-y-3">
              {exp.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-slate-300"
                >
                  <span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}