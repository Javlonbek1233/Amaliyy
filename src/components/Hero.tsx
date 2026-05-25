import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, ChevronRight, Compass, Sparkles, Anchor, Plane, Mountain } from "lucide-react";
import { destinations } from "../data";

interface HeroProps {
  onPreSelectDest: (destId: string, customTier?: string) => void;
}

export default function Hero({ onPreSelectDest }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [selectedTransport, setSelectedTransport] = useState<"Yacht" | "Jet" | "Helicopter">("Jet");
  const [selectedDestId, setSelectedDestId] = useState(destinations[0].id);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Background items represent absolute luxury options
  const heroSlides = [
    {
      title: "Elevating Life's Finest Pathways",
      highlight: "Uncharted Sovereign Waters",
      tagline: "VELAATARA ATOL, MALDIVES",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1920",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-resort-in-maldives-40546-large.mp4",
      service: "Private Lagoon Catamarans"
    },
    {
      title: "Grand Alpine Citadels",
      highlight: "Sovereign Snow Peak Heliskiing",
      tagline: "MATTERHORN REFUGE, SWITZERLAND",
      image: "https://images.unsplash.com/photo-1548138014-ab9caa02598a?q=80&w=1920",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountain-peaks-during-sunset-41618-large.mp4",
      service: "Dedicated Avalanche Escort"
    },
    {
      title: "Mediterranean Renaissance",
      highlight: "Classical Amalfi Coastal Drifts",
      tagline: "AURA COASTAL VILLA, POSITANO",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1920",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-yacht-in-the-ocean-40994-large.mp4",
      service: "Vintage 1968 Riva Speedboat"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handleVideoToggle = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const handleBeginJourney = () => {
    let tierPreset = "Royal Sovereign";
    if (selectedTransport === "Yacht") tierPreset = "Royal Sovereign";
    else if (selectedTransport === "Jet") tierPreset = "Imperator Club";
    else tierPreset = "Elite";

    onPreSelectDest(selectedDestId, tierPreset);
    
    // Smooth scroll down to booking
    const target = document.querySelector("#booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="hero" className="relative h-screen w-full overflow-hidden bg-obsidian flex flex-col justify-center">
      {/* Subtle radial gold glow backdrop of the Elegant Dark theme */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,#C5A059_0%,transparent_70%)] z-20"></div>

      {/* Immersive Background Slider */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Overlay Grid to maintain solid contrast for luxury fonts */}
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/45 to-obsidian z-20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-transparent z-20 pointer-events-none" />

          {/* Video or Image background fallback */}
          {slide.videoUrl && idx === currentSlide ? (
            <video
              ref={videoRef}
              key={slide.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
              referrerPolicy="no-referrer"
              poster={slide.image}
            >
              <source src={slide.videoUrl} type="video/mp4" />
            </video>
          ) : (
            <img
              src={slide.image}
              alt={slide.tagline}
              className="absolute inset-0 w-full h-full object-cover scale-[1.03] animate-ken-burns"
              referrerPolicy="no-referrer"
            />
          )}
        </div>
      ))}

      {/* Floating Status / Cinematic Controls */}
      <div className="absolute top-[120px] lg:top-36 right-6 md:right-12 z-30 flex items-center gap-4">
        <button
          onClick={handleVideoToggle}
          className="flex items-center gap-2 px-4 py-2 border border-white/10 bg-black/60 backdrop-blur-md text-gold-400 text-[10px] font-mono tracking-widest uppercase hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 rounded-none cursor-pointer"
        >
          {isVideoPlaying ? <Pause className="w-3.5 h-3.5 animate-pulse" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isVideoPlaying ? "SUSPEND MOTION" : "CINEMATIC STREAM"}</span>
        </button>
      </div>

      {/* Hero Content Display */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pt-16 flex flex-col gap-6 md:gap-8 items-start">
        {/* Animated Subtitle Tag */}
        <div className="flex items-center gap-3 py-1.5 px-4 border border-white/10 bg-black/80 backdrop-blur-sm self-start rounded-none">
          <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="font-mono text-[9px] text-gold-400 uppercase tracking-[0.4em]">
            Selected Retreat — {heroSlides[currentSlide].tagline}
          </span>
        </div>

        {/* Dynamic Display Typography with smooth transitions */}
        <div className="max-w-3xl flex flex-col gap-4">
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light text-white leading-[0.9] tracking-tight">
            {heroSlides[currentSlide].title}
          </h1>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-light italic text-gold-400 tracking-wide mt-1">
            {heroSlides[currentSlide].highlight}
          </h2>
          <p className="text-gray-300 text-xs md:text-sm font-light tracking-wide max-w-lg leading-relaxed mt-2 opacity-80">
             Bhutan to Positano. Experience curated expeditions designed around private heli-shuttles, historic sanctuaries, and the meticulous luxury of absolute silence.
          </p>
        </div>

        {/* Quick Launch Travel Query Hub */}
        <div className="w-full max-w-4xl bg-[#0F0F0F]/95 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-none shadow-2xl shadow-black/80 grid grid-cols-1 md:grid-cols-4 gap-6 items-center mt-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,#C5A059_0%,transparent_50%)] opacity-[0.08] pointer-events-none" />
          
          {/* Destination Choose */}
          <div className="flex flex-col gap-2 relative z-10 w-full">
            <label className="text-[9px] font-mono tracking-[0.25em] text-gold-400 uppercase">
              SELECT DESTINATION
            </label>
            <select
              value={selectedDestId}
              onChange={(e) => setSelectedDestId(e.target.value)}
              className="bg-[#1A1A1A] border border-white/10 focus:border-gold-400 p-2.5 rounded-none text-white text-xs tracking-wider focus:outline-none cursor-pointer font-serif transition-all w-full select-none"
            >
              {destinations.map((dest) => (
                <option key={dest.id} value={dest.id} className="bg-obsidian">
                  {dest.title}
                </option>
              ))}
            </select>
          </div>

          {/* Transport choose */}
          <div className="flex flex-col gap-2 relative z-10">
            <label className="text-[9px] font-mono tracking-[0.25em] text-gold-400 uppercase">
              TRANSPORTATION TIER
            </label>
            <div className="grid grid-cols-3 gap-1 bg-[#1A1A1A] border border-white/10 p-1 rounded-none">
              {(["Jet", "Yacht", "Helicopter"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSelectedTransport(mode)}
                  className={`py-1.5 text-[10px] font-mono uppercase tracking-widest rounded-none transition-all ${
                    selectedTransport === mode
                      ? "bg-gold-500 text-black font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {mode === "Jet" && <Plane className="w-3.5 h-3.5 mx-auto" />}
                  {mode === "Yacht" && <Anchor className="w-3.5 h-3.5 mx-auto" />}
                  {mode === "Helicopter" && <Mountain className="w-3.5 h-3.5 mx-auto" />}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Concierge Info */}
          <div className="flex flex-col gap-1 relative z-10">
            <label className="text-[9px] font-mono tracking-[0.25em] text-gold-400 uppercase">
              PREMIUM INCLUSION PRESET
            </label>
            <span className="text-white text-xs font-serif italic truncate">
              {heroSlides[currentSlide].service}
            </span>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">
              Elite private flight transit
            </span>
          </div>

          {/* Booking submission */}
          <button
            onClick={handleBeginJourney}
            className="w-full py-4.5 bg-gold-500 hover:brightness-110 active:scale-97 text-black font-mono text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative z-10 rounded-none shadow-xl flex items-center justify-center gap-2 group cursor-pointer border border-gold-500"
          >
            <span>CONCEIVE ITINERARY</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Slide Indicators inside bottom-left */}
      <div className="absolute bottom-8 left-6 md:left-12 z-30 flex items-center gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className="h-1 transition-all text-xs cursor-pointer"
            aria-label={`Go to slide ${idx + 1}`}
          >
            <div
              className={`h-full transition-all duration-500 ${
                idx === currentSlide ? "w-10 bg-gold-400" : "w-3 bg-gray-700 hover:bg-gray-500"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
