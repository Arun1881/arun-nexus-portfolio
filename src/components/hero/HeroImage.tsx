"use client";

import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="relative flex items-center justify-center w-full h-[750px]">

      {/* Main Glow */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />

      <div className="absolute w-[350px] h-[350px] bg-purple-500/20 blur-[120px] rounded-full" />

      {/* Orbit Ring */}
      <div className="absolute w-[520px] h-[520px] rounded-full border border-cyan-500/10 animate-spin [animation-duration:40s]" />

      <div className="absolute w-[450px] h-[450px] rounded-full border border-purple-500/10 animate-spin [animation-duration:25s] [animation-direction:reverse]" />

      {/* Floating Nodes */}
      <div className="absolute top-24 left-20 w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

      <div className="absolute top-40 right-16 w-3 h-3 rounded-full bg-purple-400 animate-pulse" />

      <div className="absolute bottom-32 left-16 w-3 h-3 rounded-full bg-blue-400 animate-pulse" />

      <div className="absolute bottom-20 right-20 w-3 h-3 rounded-full bg-cyan-300 animate-pulse" />

      {/* Character Image */}
      <div className="relative z-10">

        <Image
          src="/profile.jpg"
          alt="M Arun"
          width={550}
          height={750}
          priority
          className="
            object-contain
            drop-shadow-[0_0_60px_rgba(0,255,255,0.35)]
            select-none
          "
        />

      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />

    </div>
  );
}