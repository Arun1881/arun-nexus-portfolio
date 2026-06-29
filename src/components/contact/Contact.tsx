export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-10 lg:p-14">

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5" />

        <div className="relative z-10">
          <h2 className="text-5xl font-bold text-white mb-4">
            LET'S CONNECT
          </h2>

          <p className="text-slate-400 text-lg max-w-3xl mb-12">
            I'm open to opportunities in Data Analytics, Network Engineering,
            AI Development, Telecom Analytics, and Business Intelligence.
          </p>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Left Side */}
            <div className="space-y-8">

              <div>
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] mb-2">
                  Email
                </p>
                <a
                  href="mailto:yourmail@gmail.com"
                  className="text-white text-xl hover:text-cyan-400 transition"
                >
                  arunmanmadhan@gmail.com
                </a>
              </div>

              <div>
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] mb-2">
                  Phone
                </p>
                <a
                  href="tel:+919999999999"
                  className="text-white text-xl hover:text-cyan-400 transition"
                >
                  +91 8075213696
                </a>
              </div>

              <div>
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] mb-2">
                  Location
                </p>
                <p className="text-white text-xl">
                  Kerala, India
                </p>
              </div>

            </div>

            {/* Right Side */}
            <div className="space-y-8">

              <div>
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] mb-2">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/arun-manmadhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-xl hover:text-cyan-400 transition"
                >
                  linkedin.com/in/arun-manmadhan
                </a>
              </div>

              <div>
                <p className="text-cyan-400 text-xs uppercase tracking-[0.25em] mb-2">
                  GitHub
                </p>
                <a
                  href="https://github.com/Arun1881"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-xl hover:text-cyan-400 transition"
                >
                  github.com/Arun1881
                </a>
              </div>

              <div className="pt-6">
                <a
                  href="mailto:yourmail@gmail.com"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-8 py-4 text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300"
                >
                  <span>Let's Talk</span>

                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}