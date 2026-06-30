"use client";

import Link from "next/link";

export default function Navbar() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between rounded-2xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl px-6 py-4">

          {/* Logo */}
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white">
              M ARUN
            </h1>

            <p className="text-xs text-cyan-400 tracking-[0.2em] uppercase">
              Data Analyst & AI Developer
            </p>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-slate-300 hover:text-cyan-400 transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Resume Button */}
          <a
            href="/Arun_M_Resume.pdf"
            download="Arun_M_Resume.pdf"
            className="hidden md:flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300"
          >
            Download Resume
          </a>

        </div>
      </div>
    </header>
  );
}