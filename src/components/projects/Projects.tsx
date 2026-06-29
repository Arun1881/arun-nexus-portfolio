"use client";

import Link from "next/link";
import { Activity, BrainCircuit } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-[#030712]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Portfolio Highlights
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* AI Telecom Analytics */}
          <div className="group rounded-3xl overflow-hidden border border-cyan-500/20 bg-[#081120]/80 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500">
            <div className="h-[260px] overflow-hidden">
              <img
                src="/projects/telecom-analytics.png"
                alt="AI Telecom Analytics"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-bold text-white">
                  AI Telecom Analytics
                </h3>
              </div>

              <p className="text-gray-400 mb-5 leading-relaxed">
                Enterprise-grade telecom analytics platform powered
                by AI, Power BI, SQL, and Machine Learning for KPI
                monitoring, traffic intelligence, predictive
                analytics, and business insights.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  Python
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  Power BI
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  SQL
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  Machine Learning
                </span>
              </div>

              <Link
                href="/projects/ai-telecom-analytics"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-medium transition-all duration-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              >
                View Project →
              </Link>
            </div>
          </div>

          {/* AI Network Problem Analyst */}
          <div className="group rounded-3xl overflow-hidden border border-cyan-500/20 bg-[#081120]/80 backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-500">
            <div className="h-[260px] overflow-hidden">
              <img
                src="/projects/network-analyst.png"
                alt="AI Network Problem Analyst"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <BrainCircuit className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-bold text-white">
                  AI Network Problem Analyst
                </h3>
              </div>

              <p className="text-gray-400 mb-5 leading-relaxed">
                AI-powered network troubleshooting and monitoring
                platform designed for fault detection, outage
                prediction, root-cause analysis, and intelligent
                recommendations.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  Python
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  CCNA
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  Networking
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                  AI
                </span>
              </div>

              <Link
                href="/projects/ai-network-problem-analyst"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-medium transition-all duration-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              >
                View Project →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}