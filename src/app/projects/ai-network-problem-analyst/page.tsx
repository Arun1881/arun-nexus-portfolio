"use client";

import React from "react";

export default function NetworkAnalyzerPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* HERO SECTION */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-cyan-400">
          AI Network Analyzer Dashboard
        </h1>
        <p className="text-gray-400 mt-3">
          Real-time AI-powered network traffic monitoring and anomaly detection system
        </p>
      </div>

      {/* BUTTONS */}
      <div className="flex justify-center gap-4 mb-8">
        <a
          href="https://ai-network-analyzer.onrender.com"
          target="_blank"
          className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-black font-semibold shadow-lg"
        >
          🚀 Launch Live Dashboard
        </a>

        <a
          href="https://github.com/Arun1881/ai_network_analyzer"
          target="_blank"
          className="px-6 py-3 border border-cyan-500 text-cyan-400 hover:bg-cyan-900 rounded-lg"
        >
          📂 View Source Code
        </a>
      </div>

      {/* DASHBOARD EMBED */}
      <div className="w-full h-[80vh] border border-cyan-700 rounded-xl overflow-hidden shadow-2xl">
        <iframe
          src="https://ai-network-analyzer.onrender.com"
          className="w-full h-full"
          style={{ border: "none" }}
        />
      </div>

      {/* FEATURES SECTION */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        
        <div className="p-5 bg-gray-900 rounded-xl border border-gray-800">
          <h3 className="text-cyan-400 font-semibold text-lg">
            📡 Real-time Monitoring
          </h3>
          <p className="text-gray-400 text-sm mt-2">
            Tracks live network packets, IP traffic, and protocol behavior.
          </p>
        </div>

        <div className="p-5 bg-gray-900 rounded-xl border border-gray-800">
          <h3 className="text-cyan-400 font-semibold text-lg">
            🤖 AI Analysis
          </h3>
          <p className="text-gray-400 text-sm mt-2">
            Detects anomalies and unusual traffic patterns using AI logic.
          </p>
        </div>

        <div className="p-5 bg-gray-900 rounded-xl border border-gray-800">
          <h3 className="text-cyan-400 font-semibold text-lg">
            📊 Visual Dashboard
          </h3>
          <p className="text-gray-400 text-sm mt-2">
            Interactive graphs and insights using Plotly analytics.
          </p>
        </div>

      </div>
    </div>
  );
}