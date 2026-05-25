export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  region: string;
  description: string;
  image: string;
  videoUrl?: string;
  mapX: number; // Percentage coordinate on SVG Map (0 to 100)
  mapY: number; // Percentage coordinate on SVG Map (0 to 100)
  duration: string;
  tags: string[];
  rating: number;
  costRange: string;
  basePrice: number;
  itinerary: ItineraryItem[];
  customServices: string[];
}

export interface Tour {
  id: string;
  title: string;
  category: "Sea" | "Air" | "Land";
  description: string;
  image: string;
  price: number;
  duration: string;
  groupSize: string;
  nextDeparture: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  location: string;
  category: "Sea" | "Air" | "Land";
}

export interface Review {
  id: string;
  name: string;
  role: string;
  reviewText: string;
  rating: number;
  avatar: string;
  location: string;
  tourName: string;
}

export interface BookingDetails {
  destinationId: string;
  tourId: string | "custom";
  guestCount: number;
  startDate: string;
  durationDays: number;
  tier: "Elite" | "Royal Sovereign" | "Imperator Club";
  selectedServices: string[];
  yachtOption?: string;
  specialRequests?: string;
}
