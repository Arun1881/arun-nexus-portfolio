"use client";

import HeroInfo from "./HeroInfo";
import HeroImage from "./HeroImage";
import GlobeCard from "./GlobeCard";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#030712]"
    >
      {/* Background Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px]" />
        <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-purple-500/10 blur-[180px]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500/5 blur-[200px]" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_550px_1fr] gap-8 items-center min-h-screen">

          {/* LEFT SIDE */}
          <div className="order-2 lg:order-1">
            <HeroInfo />
          </div>

          {/* CENTER CHARACTER */}
          <div className="order-1 lg:order-2 flex justify-center">
            <HeroImage />
          </div>

          {/* RIGHT GLOBE */}
          <div className="order-3 flex justify-center lg:justify-end">
            <GlobeCard />
          </div>

        </div>
      </div>
    </section>
  );
}