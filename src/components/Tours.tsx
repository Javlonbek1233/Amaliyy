import React from "react";
import { Anchor, Plane, Mountain, Compass, Calendar, Users, Award, Ticket, Sparkles } from "lucide-react";
import { tours } from "../data";
import { Tour } from "../types";

interface ToursProps {
  onPreSelectTour: (tourId: string, destId?: string) => void;
}

export default function Tours({ onPreSelectTour }: ToursProps) {
  const getCategoryIcon = (category: "Sea" | "Air" | "Land") => {
    switch (category) {
      case "Sea":
        return <Anchor className="w-4 h-4 text-cyan-400" />;
      case "Air":
        return <Plane className="w-4 h-4 text-indigo-400 animate-pulse" />;
      case "Land":
        return <Mountain className="w-4 h-4 text-amber-500" />;
    }
  };

  const handleBookTour = (tour: Tour) => {
    // Determine appropriate destination preset if applicable
    let destPreset = "maldives-atoll";
    if (tour.category === "Air") destPreset = "swiss-alps";
    else if (tour.category === "Land") destPreset = "canyon-zenith";

    onPreSelectTour(tour.id, destPreset);
    
    const target = document.querySelector("#booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="tours" className="py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
      {/* Decorative side lines */}
      <div className="absolute right-6 md:right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header section */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <div className="flex items-center gap-2 text-gold-400 font-mono text-[10px] uppercase tracking-[0.4em]">
            <Compass className="w-4 h-4 text-gold-400 animate-spin-slow" />
            <span>Sovereign Expeditions</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light max-w-2xl leading-tight">
            Curated Private Expeditions
          </h2>
          <p className="text-gray-400 text-xs font-light max-w-md mt-2 leading-relaxed opacity-85">
            Fully customized, highly restricted groups. Access historical realms, custom superyacht charters, or uncharted peak glaciers under absolute safety.
          </p>
        </div>

        {/* Tours Layout Row/Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:pl-8">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="flex flex-col bg-[#0F0F0F] border border-white/10 hover:border-gold-400/30 rounded-none overflow-hidden transition-all duration-500 hover:-translate-y-2 group shadow-xl"
            >
              {/* Tour photo header */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] to-black/25 z-10" />
                <img
                  src={tour.image}
                  alt={tour.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Floating category banner top-left */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-none bg-black/90 border border-white/10">
                  {getCategoryIcon(tour.category)}
                  <span className="font-mono text-[8px] text-white uppercase tracking-widest font-semibold">
                    {tour.category} EXPEDITION
                  </span>
                </div>

                {/* Duration price bottom left */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between">
                  <span className="font-serif text-base text-white font-light italic bg-black/60 px-3 py-1 rounded-none backdrop-blur-xs border border-white/5">
                    {tour.duration}
                  </span>
                </div>
              </div>

              {/* Tour Specifications Summary Table */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl text-white font-light leading-tight group-hover:text-gold-400 transition-colors">
                    {tour.title}
                  </h3>
                  <p className="text-gray-400 text-xs font-light leading-relaxed opacity-85">
                    {tour.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 py-4 border-y border-white/10 mt-2">
                    <div className="flex items-center gap-2 text-[11px] text-gray-400 font-mono uppercase">
                      <Calendar className="w-3.5 h-3.5 text-gold-400" />
                      <div>
                        <div className="text-[8px] text-gray-500">DEPARTS</div>
                        <div className="text-white font-semibold truncate text-[9px]">{tour.nextDeparture}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-gray-400 font-mono uppercase">
                      <Users className="w-3.5 h-3.5 text-gold-400" />
                      <div>
                        <div className="text-[8px] text-gray-500">GROUP CAPACITY</div>
                        <div className="text-white font-semibold truncate text-[9px]">{tour.groupSize}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom Highlights List */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[9px] text-gold-400 tracking-[0.2em] uppercase flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-3 h-3" />
                    SOVEREIGN EXCLUSIVES
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {tour.highlights.map((highlight, hidx) => (
                      <li key={hidx} className="flex items-start gap-2 text-[11px] text-gray-300 font-light opacity-90">
                        <span className="text-gold-400 text-xs mt-0.5 leading-none">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & Booking Action */}
                <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                      VIP CHARTER PRICE
                    </span>
                    <span className="text-white text-lg font-mono font-bold">
                      ${tour.price.toLocaleString()}{" "}
                      <span className="text-[10px] text-gold-400 font-light font-serif">USD / Base</span>
                    </span>
                  </div>

                  <button
                    onClick={() => handleBookTour(tour)}
                    className="w-full py-3.5 border border-gold-400 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 text-[10px] font-mono font-bold uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 rounded-none"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    SELECT SOVEREIGN PASS
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
