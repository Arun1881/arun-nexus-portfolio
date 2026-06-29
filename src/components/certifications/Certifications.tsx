import Image from "next/image";

export default function Certifications() {
  const certifications = [
    {
      title: "CCNA (Cisco Certified Network Associate)",
      issuer: "Network Rhinos",
      year: "2025",
      image: "/certificates/ccna.jpg",
      link: "/certificates/ccna.jpg",
    },
    {
      title: "Python Internship",
      issuer: "Zobli International",
      year: "2025",
      image: "/certificates/python-internship.jpg",
      link: "/certificates/python-internship.jpg",
    },
    {
      title: "Post Graduate Diploma in Building Management Systems",
      issuer: "SMEC / NSDC",
      year: "2020",
      image: "/certificates/bms-diploma.jpg",
      link: "/certificates/bms-diploma.jpg",
    },
  ];

  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="text-center mb-14">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Certifications
        </p>

        <h2 className="text-5xl font-bold text-white mt-3">
          Professional Certifications
        </h2>

        <p className="text-slate-400 mt-4 max-w-3xl mx-auto">
          Professional certifications showcasing expertise in Networking,
          Python Development, Automation, and Technical Solutions.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            className="rounded-3xl overflow-hidden border border-cyan-500/20 bg-black/30 backdrop-blur-xl hover:border-cyan-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]"
          >
            <div className="relative h-64 w-full">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-cyan-400 font-medium">
                  {cert.issuer}
                </span>

                <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-xs">
                  {cert.year}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-6">
                {cert.title}
              </h3>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-xl transition"
              >
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}