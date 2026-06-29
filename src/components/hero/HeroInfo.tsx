export default function HeroContent() {
  return (
    <div className="max-w-4xl">

      <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
        Hello, I'm
      </p>

      <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
        M Arun
      </h1>

      <div className="text-2xl md:text-3xl font-semibold mb-8">
        <span className="text-cyan-400">Data Analyst</span>
        <span className="text-slate-500 mx-3">|</span>

        <span className="text-blue-400">Network Engineer</span>
        <span className="text-slate-500 mx-3">|</span>

        <span className="text-purple-400">AI Developer</span>
      </div>

      <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
        MCA Graduate with expertise in Data Analytics, Networking,
        AI Development, Power BI, Python, and building intelligent
        solutions that drive real-world impact.
      </p>

      <div className="flex flex-wrap gap-4">

        {/* View Projects */}
        <a
          href="#projects"
          className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
        >
          <span className="flex items-center gap-2">
            🚀 View My Work
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </span>
        </a>

        {/* Download Resume */}
        <a
  href="/Arun_M_Resume.pdf"
  download="M_Arun_Resume.pdf"
  className="px-8 py-4 rounded-2xl bg-cyan-500 text-white"
>
  📄 Download Resume
</a>
        {/* Contact */}
        <a
          href="#contact"
          className="px-8 py-4 rounded-2xl border border-purple-500/40 bg-black/30 backdrop-blur-xl text-purple-300 font-semibold transition-all duration-300 hover:bg-purple-500/20 hover:text-white hover:scale-105"
        >
          💬 Get In Touch
        </a>

      </div>

    </div>
  );
}