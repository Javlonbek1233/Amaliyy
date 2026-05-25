import React, { useState, useEffect } from "react";
import { Sparkles, Check, ArrowRight, ShieldCheck, HelpCircle, FileText, Heart, Compass, CheckCircle2, RefreshCw } from "lucide-react";
import { destinations, tours } from "../data";
import { BookingDetails } from "../types";

interface BookingProps {
  preSelectDestId: string;
  preSelectTourId: string;
  preSelectTier: string;
  onClearPresets: () => void;
}

export default function Booking({ preSelectDestId, preSelectTourId, preSelectTier, onClearPresets }: BookingProps) {
  // Base State configurations
  const [destId, setDestId] = useState(preSelectDestId || destinations[0].id);
  const [tourId, setTourId] = useState(preSelectTourId || "custom");
  const [guestCount, setGuestCount] = useState(2);
  const [durationDays, setDurationDays] = useState(7);
  const [startDate, setStartDate] = useState("2026-07-20");
  const [tier, setTier] = useState<"Elite" | "Royal Sovereign" | "Imperator Club">("Royal Sovereign");
  
  // Custom inclusion extras
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  
  // Guest submission values
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState("");
  const [formError, setFormError] = useState("");

  // Submitting States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confCode, setConfCode] = useState("");

  const selectedDestination = destinations.find((d) => d.id === destId) || destinations[0];

  // Dynamically update states when parent props change
  useEffect(() => {
    if (preSelectDestId) {
      setDestId(preSelectDestId);
    }
  }, [preSelectDestId]);

  useEffect(() => {
    if (preSelectTourId) {
      setTourId(preSelectTourId);
    }
  }, [preSelectTourId]);

  useEffect(() => {
    if (preSelectTier) {
      setTier(preSelectTier as any);
    }
  }, [preSelectTier]);

  // Handle selected extras mapping when user swaps destination
  useEffect(() => {
    setSelectedExtras([]);
  }, [destId]);

  const toggleExtra = (extra: string) => {
    if (selectedExtras.includes(extra)) {
      setSelectedExtras(selectedExtras.filter((e) => e !== extra));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  // Pricing Model Logic
  const getCalculatedPrice = () => {
    let basePricePerDay = selectedDestination.basePrice / 7; // Base 7-day cost divided
    let dailyCostUnit = basePricePerDay * durationDays;

    let tierMultiplier = 1.0;
    if (tier === "Royal Sovereign") tierMultiplier = 1.5;
    else if (tier === "Imperator Club") tierMultiplier = 2.2;

    let subtotalBase = dailyCostUnit * guestCount * tierMultiplier;

    // Added tour specific fee if applicable
    let tourPremium = 0;
    if (tourId !== "custom") {
      const activeTourObj = tours.find((t) => t.id === tourId);
      if (activeTourObj) {
        tourPremium = activeTourObj.price * 0.15; // 15% VIP surcharge for tour alignment fee
      }
    }

    // Add selected extras at $1,250 USD flat per concierge option chosen per guest
    const extrasTotal = selectedExtras.length * 1250 * guestCount;

    const netAmount = subtotalBase + tourPremium + extrasTotal;
    const luxuryTaxAndInsurance = netAmount * 0.085; // 8.5% High tier VAT & private transport cargo insurance
    const grandTotal = netAmount + luxuryTaxAndInsurance;

    return {
      dailyPrice: Math.round(basePricePerDay),
      itineraryBase: Math.round(subtotalBase),
      tourFee: Math.round(tourPremium),
      extrasTotal: Math.round(extrasTotal),
      taxes: Math.round(luxuryTaxAndInsurance),
      grandTotal: Math.round(grandTotal),
    };
  };

  const pricing = getCalculatedPrice();

  const handleBookingTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!lastName.trim() || !email.trim() || !phone.trim() || !startDate) {
      setFormError("Standard registry parameters required (Name, Email, Contacts and Launch Date).");
      return;
    }

    setIsSubmitting(true);
    setSubmitStep(0);

    // Multi-staged luxury transmitter sequence
    const sequence = [
      "Establishing autonomous coordinates with regional charter fleets...",
      "Reserving exclusive air corridors & harbor docking spaces...",
      "Verifying elite lifestyle credit capabilities & secure token grids...",
      "Generating unique encrypted reservation key..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 1;
      if (currentStep < sequence.length) {
        setSubmitStep(currentStep);
      } else {
        clearInterval(interval);
        // Completed
        const hex = Math.random().toString(16).substr(2, 6).toUpperCase();
        setConfCode(`AURA-9${hex}-2026`);
        setIsSubmitting(false);
        setIsSuccess(true);
        onClearPresets();
      }
    }, 1500);
  };

  const handleResetForm = () => {
    setIsSuccess(false);
    setLastName("");
    setEmail("");
    setPhone("");
    setRequests("");
    setSelectedExtras([]);
  };

  return (
    <section id="booking" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
      {/* Decorative vertical lines */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col gap-3 mb-16 md:pl-8">
        <span className="font-mono text-xs text-gold-400 tracking-[0.4em] uppercase">
          CHAMBER ARCHITECTURE
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-white font-light">
          Configure Your Pathway
        </h2>
        <div className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-transparent mt-2" />
      </div>

      {/* Main Core Flex Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start md:pl-8">
        
        {/* LEFT COLUMN: Input form settings */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {isSuccess ? (
            /* SUCCESS CERTIFICATE WRAPPER */
            <div className="p-8 md:p-12 rounded-none bg-gradient-to-br from-gold-950/20 via-[#0F0F0F] to-black border border-gold-400/30 shadow-2xl animate-scale-up text-center flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-none bg-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/20">
                <CheckCircle2 className="w-10 h-10 text-black font-bold" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] text-gold-300 tracking-[0.25em] uppercase">
                  RESERVATION AUTHENTICATED
                </span>
                <h3 className="font-serif text-3xl text-white font-light">
                  Sovereign Passage Conceived
                </h3>
                <p className="text-gray-450 text-xs font-light max-w-md mx-auto leading-relaxed mt-1 opacity-90">
                  Your luxury travel parameters are encrypted and transmitted directly to the global operations hub. A personal dedicated travel advisor will contact you by telephone within 15 minutes to secure final transfers.
                </p>
              </div>

              {/* Secure Token Code */}
              <div className="p-6 rounded-none bg-black border border-white/10 w-full max-w-sm flex flex-col gap-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  SECURE LEDGER ACCESS CODE
                </span>
                <span className="font-mono text-lg text-gold-300 tracking-[0.15em] font-bold">
                  {confCode}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full max-w-sm pt-4 border-t border-white/10">
                <div className="text-left flex flex-col">
                  <span className="text-[9px] font-mono text-gray-500">CLIENT EMAIL</span>
                  <span className="text-xs text-white font-semibold truncate">{email}</span>
                </div>
                <div className="text-left flex flex-col">
                  <span className="text-[9px] font-mono text-gray-500">CHARTER TOTAL</span>
                  <span className="text-xs text-gold-400 font-bold">${pricing.grandTotal.toLocaleString()} USD</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetForm}
                className="mt-4 px-6 py-3.5 bg-transparent hover:bg-gold-500 hover:text-black border border-gold-400 hover:border-gold-500 text-gold-400 rounded-none text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                DRAFT NEW ITINERARY
              </button>
            </div>
          ) : (
            /* ACTIVE RESERVATION WORKPORT */
            <form onSubmit={handleBookingTrigger} className="flex flex-col gap-8 bg-[#0F0F0F] border border-white/10 p-6 md:p-10 rounded-none">
              
              {/* STAGE 1: Travel Specs */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <span className="p-1 px-2.5 rounded-none font-mono text-[9px] font-bold bg-gold-500 text-black">01</span>
                  <h3 className="font-serif text-lg text-white font-light uppercase tracking-wider">
                    Expedition Configuration
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Dest choose */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Select Elite Destination
                    </label>
                    <select
                      value={destId}
                      onChange={(e) => setDestId(e.target.value)}
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none cursor-pointer"
                    >
                      {destinations.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          {dest.title} ({dest.region.split(",")[1]?.trim() || dest.region})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tour link choose */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Link Private Expedition
                    </label>
                    <select
                      value={tourId}
                      onChange={(e) => setTourId(e.target.value)}
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="custom">Bespoke Independent Charter</option>
                      {tours.map((tour) => (
                        <option key={tour.id} value={tour.id}>
                          {tour.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date choose */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Vessel Departure Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none focus:ring-0 cursor-pointer font-mono"
                    />
                  </div>

                  {/* Guests count */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                        Sovereign Guests
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Math.max(1, parseInt(e.target.value) || 1))}
                        className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none font-mono"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                        Duration (Days)
                      </label>
                      <input
                        type="number"
                        min="5"
                        max="30"
                        value={durationDays}
                        onChange={(e) => setDurationDays(Math.max(5, parseInt(e.target.value) || 5))}
                        className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* STAGE 2: Luxury Tier selection */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <span className="p-1 px-2.5 rounded-none font-mono text-[9px] font-bold bg-gold-500 text-black">02</span>
                  <h3 className="font-serif text-lg text-white font-light uppercase tracking-wider">
                    Sovereign Luxury Tier Selection
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      name: "Elite",
                      desc: "Private villa and 24/7 dedicated local steward",
                      incMultiplier: "1.0x Base Scale"
                    },
                    {
                      name: "Royal Sovereign",
                      desc: "Michelin chef, private helicopter access, elite yachts",
                      incMultiplier: "1.5x Premium Scale"
                    },
                    {
                      name: "Imperator Club",
                      desc: "Private jet interlink, unlimited premium vintage wine cells, peak access permissions",
                      incMultiplier: "2.2x Maxima Scale"
                    }
                  ].map((tItem) => (
                    <div
                      key={tItem.name}
                      onClick={() => setTier(tItem.name as any)}
                      className={`p-4 rounded-none border cursor-pointer flex flex-col justify-between gap-4 transition-all duration-300 ${
                        tier === tItem.name
                          ? "bg-gold-500/5 border-gold-400 shadow-md shadow-gold-500/5"
                          : "bg-black border-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className={`font-mono text-[9px] font-bold ${tier === tItem.name ? "text-gold-400" : "text-gray-500"}`}>
                          {tItem.incMultiplier}
                        </span>
                        <h4 className="font-serif text-base text-white tracking-wide font-medium">
                          {tItem.name}
                        </h4>
                        <p className="text-gray-405 text-[10px] font-light leading-relaxed">
                          {tItem.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-end">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${
                          tier === tItem.name ? "bg-gold-500 border-gold-500" : "border-gray-700"
                        }`}>
                          {tier === tItem.name && <Check className="w-3 h-3 text-black" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* STAGE 3: Extras Selection */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <span className="p-1 px-2.5 rounded-none font-mono text-[9px] font-bold bg-gold-500 text-black">03</span>
                  <h3 className="font-serif text-lg text-white font-light uppercase tracking-wider">
                    Conceive Custom Extras
                  </h3>
                </div>

                <p className="text-gray-500 text-[9px] font-mono uppercase tracking-[0.15em] mb-1 font-semibold">
                  CHOOSE COMPLIMENTARY EXQUISITE UPGRADES ($1,250 USD per option per guest):
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedDestination.customServices.map((service, sitx) => {
                    const isSelected = selectedExtras.includes(service);
                    return (
                      <div
                        key={sitx}
                        onClick={() => toggleExtra(service)}
                        className={`p-3 rounded-none border cursor-pointer flex items-center justify-between gap-4 transition-all ${
                          isSelected
                            ? "bg-gold-500/5 border-gold-400"
                            : "bg-black border-white/10 hover:border-white/20"
                        }`}
                      >
                        <span className="text-[11px] text-gray-300 font-light truncate">{service}</span>
                        <div className={`w-3.5 h-3.5 rounded-none border flex items-center justify-center ${
                          isSelected ? "bg-gold-500 border-gold-500" : "border-gray-750"
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 text-black" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STAGE 4: Registry details */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <span className="p-1 px-2.5 rounded-none font-mono text-[9px] font-bold bg-gold-500 text-black">04</span>
                  <h3 className="font-serif text-lg text-white font-light uppercase tracking-wider">
                    Traveler Registry
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Last Name / Surname
                    </label>
                    <input
                      required
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Sterling-Grant"
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Secure Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. VIP@domain.com"
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      Advisor Contact Phone
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 7200"
                      className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mt-2">
                  <label className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                    Bespoke Concierge &amp; Secure Logistics Requests
                  </label>
                  <textarea
                    rows={3}
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="Provide details regarding extreme allergies, specific vintage requirements, armed security escorts, or preferred marine diving spots..."
                    className="bg-black border border-white/10 focus:border-gold-450 p-3 rounded-none text-white text-xs focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Errors &amp; Buttons */}
              <div className="flex flex-col gap-4 mt-2">
                {formError && (
                  <div className="p-3 bg-red-950/20 border border-red-500/25 text-red-400 text-xs text-center rounded-none">
                    {formError}
                  </div>
                )}

                {isSubmitting ? (
                  /* SUBMITTING TRANSMITTING SCREEN */
                  <div className="p-6 bg-[#0B0C0C] border border-white/10 text-center rounded-none flex flex-col items-center gap-4">
                    <div className="w-8 h-8 rounded-none border-2 border-gold-400 border-t-transparent animate-spin" />
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[9px] text-gold-400 uppercase tracking-widest leading-none">
                        TRANSMITTING PARAMETERS (STAGE {submitStep + 1} OF 4)
                      </span>
                      <span className="text-white text-xs font-serif italic mt-1 animate-pulse">
                        "{[
                          "Establishing autonomous coordinates with regional charter fleets...",
                          "Reserving exclusive air corridors & harbor docking spaces...",
                          "Verifying elite lifestyle credit capabilities & secure token grids...",
                          "Generating unique encrypted reservation key..."
                        ][submitStep] || "Processing secure tunnel requests..."}"
                      </span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-black text-[10px] font-mono font-bold uppercase tracking-[0.25em] rounded-none hover:border-gold-400 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>TRANSMIT VIP RESERVATION</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: Live Ledger Dynamic Pricing breakdown */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28 bg-[#0F0F0F] border border-white/10 p-6 md:p-8 rounded-none shadow-xl shadow-black/80">
          <div className="flex items-center gap-2 pb-4 border-b border-white/10">
            <Sparkles className="w-4.5 h-4.5 text-gold-400 animate-pulse" />
            <h3 className="font-serif text-lg text-white font-light tracking-wide">
              Secure Ledger Breakdown
            </h3>
          </div>

          {/* Quick selection status */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4 bg-black p-3 rounded-none border border-white/5">
              <div className="w-12 h-12 shrink-0 rounded-none overflow-hidden">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col font-serif">
                <span className="font-mono text-[9px] text-gold-400 uppercase tracking-wider">
                  TARGET RETREAT
                </span>
                <span className="text-white text-sm font-semibold truncate max-w-[200px]">
                  {selectedDestination.title}
                </span>
                <span className="text-gray-405 text-[10px] truncate max-w-[200px] opacity-80">
                  {selectedDestination.region}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-black rounded-none border border-white/5">
                <span className="text-[8px] font-mono text-gray-500 uppercase block mb-1">LUXURY TIER</span>
                <span className="text-white font-semibold font-serif">{tier}</span>
              </div>
              <div className="p-3 bg-black rounded-none border border-white/5">
                <span className="text-[8px] font-mono text-gray-500 uppercase block mb-1">GUESTS / SPEED</span>
                <span className="text-white font-semibold font-mono">
                  {guestCount} Pax • {durationDays} Days
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic LEDGER TABLE */}
          <div className="flex flex-col gap-3.5 py-4 border-y border-white/10 font-mono text-xs text-gray-400">
            {/* Daily fee */}
            <div className="flex justify-between items-center text-[10px]">
              <span>DAILY BASE CHARTER (per guest)</span>
              <span className="text-white">${pricing.dailyPrice.toLocaleString()} USD</span>
            </div>

            {/* Base Scale Total */}
            <div className="flex justify-between items-center pl-2 border-l border-gold-400/20 text-[10px]">
              <span>ITINERARY BASE ({guestCount} guests, {tier})</span>
              <span className="text-white">${pricing.itineraryBase.toLocaleString()} USD</span>
            </div>

            {/* Tour Align Premium */}
            {tourId !== "custom" && (
              <div className="flex justify-between items-center text-[10px]">
                <span>EXPEDITION ALIGNMENT CHARGE</span>
                <span className="text-white">${pricing.tourFee.toLocaleString()} USD</span>
              </div>
            )}

            {/* Selected additions */}
            <div className="flex justify-between items-center text-[10px]">
              <span>BESPOKE CONCIERGE ADDITIONS ({selectedExtras.length})</span>
              <span className="text-white">${pricing.extrasTotal.toLocaleString()} USD</span>
            </div>

            {/* Insurance fees */}
            <div className="flex justify-between items-center text-[10px] text-gray-500">
              <span>8.5% LUXURY TRANSIT TAX &amp; INSURANCE</span>
              <span>${pricing.taxes.toLocaleString()} USD</span>
            </div>
          </div>

          {/* TOTAL */}
          <div className="flex justify-between items-end">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-gold-400 uppercase tracking-widest font-bold">
                ESTIMATED CONCIERGE DUE
              </span>
              <span className="text-gray-500 text-[8px] font-mono leading-none mt-1">
                SECURE WIRE INITIATED UPON CALL
              </span>
            </div>
            <span className="font-mono text-2xl font-bold tracking-normal text-white">
              ${pricing.grandTotal.toLocaleString()} <span className="text-xs font-serif text-gold-400 font-normal">USD</span>
            </span>
          </div>

          {/* Guarantee stamp */}
          <div className="p-4 bg-black border border-white/10 rounded-none flex gap-3 items-start mt-2">
            <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[9px] text-gold-300 tracking-wider uppercase font-bold">
                AURA SOVEREIGN RESERVE GUARANTEE
              </span>
              <p className="text-gray-400 text-[10px] font-light leading-relaxed">
                All private flights feature a dual-pilot crew, private jet terminal departures, and luxury vehicle airfield drops. Cancel anytime with full token refund up to 72 hours before departure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
