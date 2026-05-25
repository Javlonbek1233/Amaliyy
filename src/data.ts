import { Destination, Tour, GalleryItem, Review } from "./types";

export const destinations: Destination[] = [
  {
    id: "maldives-atoll",
    title: "Velaatara Private Atoll",
    subtitle: "The Ultimate Overwater Sanctuary",
    region: "Baa Atoll, Maldives",
    description: "An exclusive group of private residences suspended over a crystalline, neon-blue lagoon. Accessible only by private seaplane, Velaatara features 24/7 dedicated butler service, personal ocean-view infinity pools, and direct sub-surface glass observation floors.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-resort-in-maldives-40546-large.mp4",
    mapX: 62,
    mapY: 65,
    duration: "7 to 14 Days",
    tags: ["Private Island", "Marine Sanctuary", "Yacht Deck"],
    rating: 4.98,
    costRange: "$$$$$",
    basePrice: 24000,
    itinerary: [
      { day: 1, title: "Luminescent Arrival", description: "VVIP seaplane transfer directly to your overwater master deck. Custom sunset champagne sabrage and premium caviar toast." },
      { day: 2, title: "Lagoon Exploration & Yacht Charter", description: "Cast off on a private 82ft catamaran with a dedicated marine biologist. Snorkel alongside protected manta rays." },
      { day: 3, title: "Michelin Dining Sub-Marine", description: "Indulge in an exclusive 9-course gastronomic journey 6 meters below sea level in our glass dining dome." },
      { day: 4, title: "Ayurvedic Restorative Spa Ritual", description: "Bespoke sound-therapy and massage treatments using hand-crushed pearls and golden sand oils on a private sandbank." }
    ],
    customServices: ["Private Seaplane Charter", "Underwater Photography Drone", "Personal Michelin Star Chef", "Bespoke Beach Cinematography"]
  },
  {
    id: "swiss-alps",
    title: "Citadel of the Peaks",
    subtitle: "High Alpine Majestic Solitude",
    region: "Zermatt, Switzerland",
    description: "A breathtaking high-altitude mountain retreat positioned directly opposite the majestic Matterhorn. Experience architectural grandeur with hand-carved cedar logs, state-of-the-art thermal spas, and exclusive direct helicopter access to untouched virgin ski powder pistes.",
    image: "https://images.unsplash.com/photo-1548138014-ab9caa02598a?q=80&w=1200",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountain-peaks-during-sunset-41618-large.mp4",
    mapX: 49,
    mapY: 34,
    duration: "6 to 10 Days",
    tags: ["Heliskiing", "Michelin Star Included", "Private Spa Chalet"],
    rating: 4.95,
    costRange: "$$$$$",
    basePrice: 19500,
    itinerary: [
      { day: 1, title: "Alpine Heli-Landing", description: "Direct helicopter transfer from Geneva Airport with on-board sommelier. Settle into the ski-in/ski-out Matterhorn chalet." },
      { day: 2, title: "Untrod Paths Heliskiing", description: "Sunrise summit drop-off accompanied by an Olympic alpine guide. Carve untouched glaciers." },
      { day: 3, title: "Alpine Thermal Rejuvenation", description: "Sub-zero outdoor hydrotherapy pool facing the Matterhorn, followed by live harp music by a roaring granite fireplace." },
      { day: 4, title: "The Sovereign Tasting Dinner", description: "Curated vintage tasting from our underground 3,000-bottle reserves, paired with truffles gathered from Piedmont." }
    ],
    customServices: ["Helicopter Glacier Shuttle", "Olympic Gold Medalist Ski Partner", "Dedicated Night Ski Security", "Rare Vintage Wine Curation"]
  },
  {
    id: "amalfi-estate",
    title: "Aura of Positano",
    subtitle: "Clifftop Renaissance Glamour",
    region: "Amalfi Coast, Italy",
    description: "A meticulously restored 17th-century clifftop villa with infinite Mediterranean vistas. Featuring private tiered lemon orchards, cascade pools that merge seamlessly with the sea, and a private dock housing a vintage 1968 Riva Aquarama speedboat for coastal drifts.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-yacht-in-the-ocean-40994-large.mp4",
    mapX: 47,
    mapY: 41,
    duration: "5 to 8 Days",
    tags: ["Historical Estate", "Private Sea Dock", "Vintage Speedboat"],
    rating: 4.96,
    costRange: "$$$$$",
    basePrice: 16800,
    itinerary: [
      { day: 1, title: "Coastal Greeting Port-Side", description: "Arrive on a customized master cruiser. Limone-infused welcome amenities and dynamic room customization." },
      { day: 2, title: "Vintage Riva Day Out", description: "Skippered voyage along Positano cliffs on our historic mahogany Riva speedboat. Dock at a hidden grotto." },
      { day: 3, title: "Classical Estate Gastronomy", description: "Private cooking masterclass with our Neapolitan culinary masters in our citrus orchards over-looking the sunset." },
      { day: 4, title: "Concert of the Winds", description: "Exclusive courtyard opera performance by local strings, under a romantic canopy of jasmine flowers." }
    ],
    customServices: ["Vintage Riva Speedboat", "Personal Historian & Art Curator", "Private Courtyard Opera Recital", "Capri Island Beach Club Access"]
  },
  {
    id: "kyoto-sanctuary",
    title: "The Autumn Jade Shrine",
    subtitle: "Ancient Kyoto Ryokan Heritage",
    region: "Kyoto, Japan",
    description: "An ultra-luxury secluded capsule of authentic heritage nestled inside a private bamboo reserve. Fully masterfully crafted by traditional carpenters, featuring natural spring hot stone thermal baths, tea houses from the Edo epoch, and exclusive access to shrines closed to the generic public.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-sunlight-filtering-through-the-dense-bamboo-forest-47754-large.mp4",
    mapX: 74,
    mapY: 46,
    duration: "7 to 12 Days",
    tags: ["Cultural Heritage", "Zen Gardens", "Edo-Era Tea Ceremony"],
    rating: 4.99,
    costRange: "$$$$$",
    basePrice: 21000,
    itinerary: [
      { day: 1, title: "The Jade Sanctuary Arrival", description: "Traverse a candlelit bamboo trail to your serene wooden pavilion. Welcome tea served by an 11th-generation tea master." },
      { day: 2, title: "Imperial Zen Contemplation", description: "Guided early morning zen meditation with the high abbot of a private, heritage temple. Custom design calligraphy session." },
      { day: 3, title: "Whispering Kaiseki Dinner", description: "A multi-layered 14-dish culinary meditation using rare forest foraging, seasoned over open charcoal fires." },
      { day: 4, title: "Thermal Hot Spring Onsen", description: "Soothe your senses in an outdoor cedar bath infused with fresh yuzu and hinoki pine, listening to the gentle babbling brook." }
    ],
    customServices: ["Imperial Tea Master Ceremony", "Private Zen Abbot Guide", "Custom Hand-Crafted Kimono", "Exclusive Antique Gallery Entry"]
  },
  {
    id: "canyon-zenith",
    title: "Amangiri-Style Desert Keep",
    subtitle: "Primeval Earthly Brutalism",
    region: "Canyon Point, Utah",
    description: "Positioned deep inside the ancient Navajo red-rock formations of Southern Utah. This architectural concrete brutalist masterpiece frames the primordial desert with dramatic negative space, featuring private stargazing rooftop sky platforms and deep cliffside pools.",
    image: "https://images.unsplash.com/photo-1484591974057-265bb767ef71?q=80&w=1200",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-on-scenic-coast-42468-large.mp4",
    mapX: 25,
    mapY: 42,
    duration: "5 to 9 Days",
    tags: ["Desert Brutalism", "Stargazing Observatory", "Anasazi Trail Access"],
    rating: 4.94,
    costRange: "$$$$$",
    basePrice: 18000,
    itinerary: [
      { day: 1, title: "Navajo Plateau Landing", description: "VIP private runway arrival and custom 4x4 desert cruiser pickup. Evening campfire stories under starry skies." },
      { day: 2, title: "Slot Canyon Scenic Heli-Flight", description: "Bespoke helicopter swoop through the grand escalante monument, charting uncharted red-rock slot canyons." },
      { day: 3, title: "Canyon Ridge Sound Healing", description: "Outdoor sunset sound therapy utilizing ancient acoustic structures in the natural amphitheater walls." },
      { day: 4, title: "Astronomy & Fine Wine", description: "Rooftop stargazing session guided by an astrophysicist, utilizing top-tier carbon telescope arrays." }
    ],
    customServices: ["Navajo Guide & Historian", "Carbon Fiber Telescope Array", "Custom Red-Rock Sunset DJ Set", "Extreme Desert Cruiser Fleet"]
  }
];

export const tours: Tour[] = [
  {
    id: "yacht-mediterranean",
    title: "Grand Mediterranean Yacht Voyage",
    category: "Sea",
    description: "Command an ultra-private superyacht across the French Riviera, Amalfi, and the Greek Isles. Complete with helipad, onboard gym, spa therapist, and personal dive instructor.",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800",
    price: 85000,
    duration: "10 Days",
    groupSize: "Up to 8 Guests",
    nextDeparture: "July 12, 2026",
    highlights: ["VIP Monaco Helicopter Slot", "Onboard Michelin Chef", "Jet Skies & Submersible Exploration", "Custom Beach Club Takeovers"]
  },
  {
    id: "polar-helicopter",
    title: "South Pole Majestic Glacier Safari",
    category: "Air",
    description: "Journey beyond the edges of the map via modern extreme-range private turboprop and private helicopter fleets. Stand on the pristine white, ancient plateau of Antarctica in pure style and warm luxury.",
    image: "https://images.unsplash.com/photo-1516641396056-0ce60a35d1f8?q=80&w=800",
    price: 115000,
    duration: "8 Days",
    groupSize: "Up to 6 Guests",
    nextDeparture: "December 05, 2026",
    highlights: ["Luxury Polar Dome Glamping", "Two Helicopter Ice Landings", "Emperor Penguin Colony VIP Access", "Ice Cave Champagne Bar Session"]
  },
  {
    id: "safari-private-jet",
    title: "Serengeti & Okavango Private Jet Safari",
    category: "Land",
    description: "Jet directly between private reserves across Africa's majestic plains. Bypass airports with exclusive direct charter flights and stay in stunning world-class cliffside glass villas.",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800",
    price: 72000,
    duration: "12 Days",
    groupSize: "Up to 10 Guests",
    nextDeparture: "September 18, 2026",
    highlights: ["Exclusive Private Reserve Rights", "Night Safari Infrared Optics", "Onboarding Cheetah Specialist", "Private Hot Air Balloon Over Savannah"]
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal1",
    url: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?q=80&w=800",
    title: "Seashore Infinite Bliss",
    location: "Maldives",
    category: "Sea"
  },
  {
    id: "gal2",
    url: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=800",
    title: "Secluded Sunbeams",
    location: "Kyoto Woodwalk",
    category: "Land"
  },
  {
    id: "gal3",
    url: "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=800",
    title: "Chopin Under High Spires",
    location: "Amalfi Orchestra",
    category: "Sea"
  },
  {
    id: "gal4",
    url: "https://images.unsplash.com/photo-1519074069444-1ba4e6663104?q=80&w=800",
    title: "The Ultimate Summit Glift",
    location: "Swiss Heights",
    category: "Air"
  },
  {
    id: "gal5",
    url: "https://images.unsplash.com/photo-1472214222541-d510753a4707?q=80&w=800",
    title: "Primeval Canyon Ascent",
    location: "Utah Canyons",
    category: "Land"
  },
  {
    id: "gal6",
    url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800",
    title: "Private Inbound Flight",
    location: "Bespoke Aviation",
    category: "Air"
  }
];

export const reviews: Review[] = [
  {
    id: "rev1",
    name: "Sir Alistair Sterling-Grant",
    role: "Philanthropist & Explorer",
    reviewText: "The degree of execution on Velaatara Atoll surpassed even my most stringent expectations. Finding private, undisturbed spaces with Michelin-caliber food at immediate reach is rare. This represents the absolute peak of modern hospitality.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    location: "London, UK",
    tourName: "Velaatara Private Atoll"
  },
  {
    id: "rev2",
    name: "Elena Rostova",
    role: "Architectural Designer",
    reviewText: "Amangiri-style brutalism set against raw desert geometry gave me profound inspiration. Watching the stars on the Navajo sky decks with a professional astrophysicist curated only for us has permanently changed my view of travel.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    location: "Milan, Italy",
    tourName: "Desert Brutalism"
  },
  {
    id: "rev3",
    name: "Dr. Kenji Tanaka",
    role: "Biotech Managing Partner",
    reviewText: "The exclusive Edo-era tea masters and temple abbots access was breathtaking. Kyoto is deep, but this level of private access inside highly restricted, historic sites represents genuine cultural respect and peerless organizational power.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    location: "Tokyo, Japan",
    tourName: "Autumn Jade Shrine"
  }
];
