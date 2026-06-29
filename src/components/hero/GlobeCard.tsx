"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

export default function GlobeCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);

  const [size, setSize] = useState({ width: 0, height: 0 });
  const [arcs, setArcs] = useState<any[]>([]);
  const [glitters, setGlitters] = useState<any[]>([]);

  // 🌍 nodes
  const nodes = [
    { lat: 20.5937, lng: 78.9629, color: "#00d9ff" },
    { lat: 37.7749, lng: -122.4194, color: "#8b5cf6" },
    { lat: 51.5074, lng: -0.1278, color: "#22c55e" },
    { lat: 35.6762, lng: 139.6503, color: "#38bdf8" },
    { lat: -33.8688, lng: 151.2093, color: "#f472b6" },
  ];

  // 📏 responsive sizing FIX (important)
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // 🌍 globe controls + PERFECT CENTER FIX
  useEffect(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableZoom = false;
      controls.enablePan = false;
    }
  }, []);

  // ⚡ LIVE ARCS (traffic)
  useEffect(() => {
    const interval = setInterval(() => {
      const from = nodes[Math.floor(Math.random() * nodes.length)];
      let to = nodes[Math.floor(Math.random() * nodes.length)];

      while (to === from) {
        to = nodes[Math.floor(Math.random() * nodes.length)];
      }

      setArcs((prev) => [
        ...prev.slice(-30),
        {
          startLat: from.lat,
          startLng: from.lng,
          endLat: to.lat,
          endLng: to.lng,
          color: from.color,
        },
      ]);
    }, 700);

    return () => clearInterval(interval);
  }, []);

  // ✨ DATA GLITTER ORBIT ENGINE (NEW FEATURE)
  useEffect(() => {
    const interval = setInterval(() => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.05; // orbit around globe

      setGlitters((prev) => [
        ...prev.slice(-120),
        {
          lat: 20 + Math.sin(angle) * 40,
          lng: 78 + Math.cos(angle) * 80,
          size: Math.random() * 0.4 + 0.1,
        },
      ]);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[560px] w-full rounded-2xl overflow-hidden bg-[#050814] border border-cyan-400/20"
    >
      {/* 🌌 deep space glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,255,0.25),transparent_60%)]" />

      {/* grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {size.width > 0 && (
        <Globe
          ref={globeRef}
          width={size.width}
          height={size.height}
          backgroundColor="rgba(0,0,0,0)"

          // 🌍 EARTH
          globeImageUrl="https://unpkg.com/three-globe/example/img/earth-night.jpg"
          bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"

          showAtmosphere
          atmosphereColor="#00d9ff"
          atmosphereAltitude={0.25}

          // 📡 ARCS (NETWORK FLOW)
          arcsData={arcs}
          arcColor={(d: any) => d.color}
          arcStroke={0.6}
          arcAltitude={0.28}
          arcDashLength={0.6}
          arcDashGap={2}
          arcDashAnimateTime={1200}

          // ✨ GLITTERS (DATA PARTICLES)
          pointsData={glitters}
          pointLat={(d: any) => d.lat}
          pointLng={(d: any) => d.lng}
          pointColor={() => "#00d9ff"}
          pointRadius={(d: any) => d.size}
          pointAltitude={0.02}
        />
      )}

      {/* 🔵 inner glow ring */}
      <div className="absolute inset-0 shadow-[inset_0_0_260px_rgba(0,217,255,0.25)]" />

      {/* 🧠 HUD */}
      <div className="absolute top-4 left-4 text-xs text-cyan-300 bg-black/40 px-3 py-1 rounded-full border border-cyan-500/20 backdrop-blur">
        🌐 NETWORK COMMAND CENTER — LIVE TELEMETRY
      </div>

      {/* 📡 STATUS */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-green-300 bg-black/30 px-3 py-1 rounded-full border border-green-500/20">
        <span className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></span>
        SYSTEM STABLE • GLOBAL ROUTING ACTIVE
      </div>

      {/* ✨ GLITTER COUNT */}
      <div className="absolute bottom-4 right-4 text-xs text-cyan-300 bg-black/30 px-3 py-1 rounded-full border border-cyan-500/20">
        DATA STREAMS: {glitters.length}
      </div>
    </div>
  );
}