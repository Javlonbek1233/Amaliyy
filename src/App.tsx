import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Tours from "./components/Tours";
import InteractiveMap from "./components/InteractiveMap";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import { Sparkles, Calendar, Heart, ShieldCheck, Compass } from "lucide-react";

export default function App() {
  // Preselection state linking modules
  const [preSelectDestId, setPreSelectDestId] = useState("");
  const [preSelectTourId, setPreSelectTourId] = useState("");
  const [preSelectTier, setPreSelectTier] = useState("");

  const handlePreSelectDest = (destId: string, tierPreset?: string) => {
    setPreSelectDestId(destId);
    setPreSelectTourId("custom");
    if (tierPreset) {
      setPreSelectTier(tierPreset);
    }
  };

  const handlePreSelectTour = (tourId: string, destIdPreset?: string) => {
    setPreSelectTourId(tourId);
    if (destIdPreset) {
      setPreSelectDestId(destIdPreset);
    }
  };

  const handleClearPresets = () => {
    setPreSelectDestId("");
    setPreSelectTourId("");
    setPreSelectTier("");
  };

  return (
    <div className="relative min-h-screen font-sans antialiased text-gray-200 select-none selection:bg-gold-500 selection:text-obsidian">
      {/* Floating Global Glassmorphism Header */}
      <Navbar />

      {/* Cinematic Hero Module */}
      <Hero onPreSelectDest={handlePreSelectDest} />

      {/* VIP welcome bar with elegant ticker */}
      <div className="bg-gradient-to-r from-gold-950/80 via-obsidian-light to-gold-950/80 border-y border-gold-300/10 py-5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono tracking-[0.2em] text-gold-300">
          <div className="flex items-center gap-2 animate-pulse justify-center">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>EXQUISITE ESCAPE WINDOW FOR YEAR 2026 NOW COMMITTABLE</span>
          </div>
          <div className="h-[1px] w-12 bg-gold-400/20 hidden md:block" />
          <div className="flex items-center gap-6 justify-center text-[10px] text-gray-400">
            <span>• JET TRANSPORTS EQUIPPED</span>
            <span>• HELICOPTER GLIDES GUARANTEED</span>
            <span>• DEDICATED SECURITY STEWARDS</span>
          </div>
        </div>
      </div>

      {/* Structured luxury sections */}
      <main className="bg-obsidian relative">
        {/* Dynamic Bento Destinations view */}
        <Destinations onPreSelectDest={handlePreSelectDest} />

        {/* Curated peak experiential Tours list */}
        <Tours onPreSelectTour={handlePreSelectTour} />

        {/* Exclusive custom styled world Vector routing Map */}
        <InteractiveMap />

        {/* Immersive categorized visual Gallery grid */}
        <Gallery />

        {/* Glowing Testimonials & chronicles panel */}
        <Reviews />

        {/* Dynamic interactive Ledger checkout booking system */}
        <Booking
          preSelectDestId={preSelectDestId}
          preSelectTourId={preSelectTourId}
          preSelectTier={preSelectTier}
          onClearPresets={handleClearPresets}
        />
      </main>

      {/* Elegant footer details and lifestyle newsletter */}
      <Footer />
    </div>
  );
}
