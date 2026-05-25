import React, { useState } from "react";
import { Globe, MapPin, Compass, ArrowRight, Plane, Navigation } from "lucide-react";
import { destinations } from "../data";
import { Destination } from "../types";

export default function InteractiveMap() {
  const [activeDest, setActiveDest] = useState<Destination>(destinations[0]);
  const [originHub, setOriginHub] = useState<"London" | "New York" | "Tokyo">("London");

  // Approximate continent vectors to create a super clean, high-luxury architectural world blueprint
  const continentsSvg = (
    <g className="opacity-15 stroke-gold-300 fill-none stroke-[0.75]">
      {/* North America */}
      <path d="M 10 15 Q 15 10 25 12 Q 30 15 35 15 Q 38 18 35 25 Q 31 35 28 40 Q 25 45 22 47 Q 15 45 12 35 Z" />
      <path d="M 12 35 Q 8 32 10 15 Z" />
      {/* South America */}
      <path d="M 22 47 Q 26 55 28 65 Q 30 75 32 85 Q 28 88 26 80 Q 23 70 20 60 Q 18 52 22 47 Z" />
      {/* Europe & Asia */}
      <path d="M 42 12 Q 50 10 60 12 Q 70 14 80 16 Q 88 20 85 30 Q 82 38 80 43 Q 75 48 70 48 Q 65 42 60 45 Q 52 48 45 42 Z" />
      <path d="M 45 42 Q 40 38 42 28 Q 40 22 42 12 Z" />
      <path d="M 78 30 Q 84 28 88 32 Q 92 36 90 42 Q 82 43 78 30 Z animate-pulse" /> {/* Japan */}
      {/* Africa */}
      <path d="M 43 42 Q 52 44 55 48 Q 58 55 58 65 Q 56 75 52 80 Q 48 80 46 72 Q 44 60 41 52 Q 40 45 43 42 Z" />
      {/* Australia */}
      <path d="M 78 68 Q 84 66 86 70 Q 88 75 84 82 Q 78 80 76 75 Q 75 70 78 68 Z" />
    </g>
  );

  // Origins coordinates on our 100x100 virtual map space
  const hubs = {
    "London": { x: 45, y: 28 },
    "New York": { x: 23, y: 31 },
    "Tokyo": { x: 79, y: 33 }
  };

  const currentHubCoords = hubs[originHub];

  // Helper to calculate elegant curved paths for flight routes
  const flightPathD = (x1: number, y1: number, x2: number, y2: number) => {
    const midX = (x1 + x2) / 2;
    // Arch upward
    const midY = (y1 + y2) / 2 - 12;
    return `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;
  };

  const calculateDistance = (x1: number, y1: number, x2: number, y2: number) => {
    const rawVal = Math.round(Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)) * 145);
    return rawVal.toLocaleString();
  };

  const handleScrollToBooking = () => {
    // Scroll directly to booking with preselection
    const section = document.querySelector("#booking");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="map-section" className="py-24 bg-[#0A0A0A] border-y border-white/10 relative overflow-hidden">
      {/* Ambient glowing radial spotlight */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-gold-400 font-mono text-[9px] uppercase tracking-[0.35em]">
              <Compass className="w-4 h-4 animate-spin-slow" />
              <span>Global Vector Blueprint</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              Interactive Sovereign Routes
            </h2>
          </div>
          <p className="max-w-md text-gray-400 text-xs font-light leading-relaxed opacity-85">
            Configure your origin departure hub to dynamically trace sovereign flight vectors, estimated distances, and private transfer connection details.
          </p>
        </div>

        {/* Origin Hub Selector Panel */}
        <div className="flex items-center gap-4 bg-[#0F0F0F] border border-white/10 p-1 px-2.5 rounded-none w-max">
          <span className="font-mono text-[9px] text-gold-400 uppercase tracking-[0.2em] pl-2 font-bold">
            DEPARTURE ORIGIN:
          </span>
          {(Object.keys(hubs) as Array<"London" | "New York" | "Tokyo">).map((hub) => (
            <button
              key={hub}
              onClick={() => setOriginHub(hub)}
              className={`py-1.5 px-4 rounded-none text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                originHub === hub
                  ? "bg-gold-500 text-black font-bold shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {hub}
            </button>
          ))}
        </div>

        {/* Main Map Arena */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-[#0F0F0F] border border-white/10 rounded-none p-6 md:p-10 relative shadow-2xl overflow-hidden">
          {/* Vector Map SVG Canvas */}
          <div className="col-span-1 lg:col-span-2 relative bg-black/40 rounded-none p-4 border border-white/5 aspect-video md:aspect-[2.1/1] flex items-center justify-center">
            <svg
              className="w-full h-full select-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Grid Lines */}
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(197, 160, 89, 0.04)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />

              {/* Ocean currents or subtle background arcs */}
              <path d="M 10 50 Q 50 40 90 50" fill="none" stroke="rgba(197, 160, 89, 0.05)" strokeWidth="0.5" strokeDasharray="2 3" />

              {/* Simplified Continents Blueprint */}
              {continentsSvg}

              {/* Selected Route Arc (Sovereign Jet Lane) */}
              <path
                d={flightPathD(currentHubCoords.x, currentHubCoords.y, activeDest.mapX, activeDest.mapY)}
                fill="none"
                stroke="url(#gradient-line)"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                className="animate-pulse"
              />

              {/* Flight Vector Path Animation Dot */}
              <circle r="1" fill="#C5A059">
                <animateMotion
                  dur="4s"
                  repeatCount="indefinite"
                  path={flightPathD(currentHubCoords.x, currentHubCoords.y, activeDest.mapX, activeDest.mapY)}
                />
              </circle>

              <defs>
                <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8c7853" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#C5A059" stopOpacity={1} />
                </linearGradient>
              </defs>

              {/* Origin Hub Marker */}
              <g transform={`translate(${currentHubCoords.x}, ${currentHubCoords.y})`}>
                <circle r="1.5" className="fill-gold-400" />
                <circle r="4" className="fill-none stroke-gold-400 stroke-[0.5] animate-ping" />
                <text y="-3" className="font-mono fill-gold-300 text-[2.5px] uppercase tracking-widest text-center" textAnchor="middle">
                  Depart: {originHub}
                </text>
              </g>

              {/* Destination Markers */}
              {destinations.map((dest) => {
                const isActive = activeDest.id === dest.id;
                return (
                  <g
                    key={dest.id}
                    transform={`translate(${dest.mapX}, ${dest.mapY})`}
                    className="cursor-pointer group"
                    onClick={() => setActiveDest(dest)}
                  >
                    <circle
                      r={isActive ? 2 : 1.2}
                      className={`transition-all duration-300 ${
                        isActive ? "fill-white" : "fill-gold-400 group-hover:fill-white"
                      }`}
                    />
                    <circle
                      r={isActive ? 5 : 3}
                      className={`fill-none stroke-[0.5] transition-all duration-300 ${
                        isActive ? "stroke-gold-400 animate-pulse" : "stroke-gold-500/35 group-hover:stroke-gold-400"
                      }`}
                    />
                    <text
                      y="5"
                      className={`font-serif text-[2.5px] tracking-wide transition-all ${
                        isActive ? "fill-white font-bold" : "fill-gray-400 group-hover:fill-gold-300"
                      }`}
                      textAnchor="middle"
                    >
                      {dest.title.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Float coordinate watermark */}
            <div className="absolute bottom-3 left-4 font-mono text-[9px] text-gold-500/40 tracking-widest uppercase">
              SECTOR GRID: [{currentHubCoords.x}°N, {currentHubCoords.y}°W] → CONTAINER AUTONOMOUS
            </div>
          </div>

          {/* Destination Detail Panel */}
          <div className="flex flex-col gap-6 relative z-10 p-2 md:p-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase">
                {activeDest.region}
              </span>
              <h3 className="font-serif text-2xl text-white font-light tracking-wide">
                {activeDest.title}
              </h3>
              <p className="text-gray-400 text-xs font-light leading-relaxed mt-1 opacity-80">
                {activeDest.description}
              </p>
            </div>

            <div className="h-[1px] w-full bg-white/10" />

            {/* Vector metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-gray-500 tracking-widest">
                  FLIGHT VECTOR
                </span>
                <span className="text-white text-xs font-bold tracking-wide flex items-center gap-1.5 mt-1.5">
                  <Plane className="w-3.5 h-3.5 text-gold-400" />
                  {originHub} → {activeDest.title.split(" ")[0]}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-gray-500 tracking-widest">
                  LINE DISTANCE
                </span>
                <span className="text-white text-xs font-bold tracking-wide flex items-center gap-1.5 mt-1.5">
                  <Navigation className="w-3.5 h-3.5 text-gold-400" />
                  {calculateDistance(currentHubCoords.x, currentHubCoords.y, activeDest.mapX, activeDest.mapY)} NM
                </span>
              </div>
            </div>

            {/* Standard Transfer Options lists */}
            <div className="flex flex-wrap gap-2">
              {activeDest.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-none bg-black border border-white/5 text-[8px] font-mono uppercase tracking-widest text-gold-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={handleScrollToBooking}
              className="mt-2 w-full py-3.5 border border-gold-400 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 text-[10px] font-mono tracking-[0.2em] uppercase rounded-none flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>CONFIGURE JET FOR THIS ROUTE</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
