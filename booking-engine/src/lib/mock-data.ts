export const hotel = {
  name: "Grand Hotel Paradise",
  tagline: "Luxury Beachfront Resort & Spa",
  location: "Maldives, South Malé Atoll",
  starRating: 5,
  checkInTime: "15:00",
  checkOutTime: "11:00",
  description:
    "Nestled along pristine white sands with crystal-clear waters, Grand Hotel Paradise offers an unparalleled escape.",
  heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
  images: [
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
  ],
  amenities: [
    { name: "Infinity Pool", icon: "waves" },
    { name: "Spa & Wellness", icon: "sparkles" },
    { name: "Fine Dining", icon: "utensils" },
    { name: "Free WiFi", icon: "wifi" },
    { name: "Airport Transfer", icon: "plane" },
    { name: "Fitness Center", icon: "dumbbell" },
    { name: "Beach Access", icon: "sun" },
    { name: "Concierge 24/7", icon: "bell" },
  ],
  rating: 4.8,
  reviewCount: 2847,
  policies: {
    cancellation: "Free cancellation up to 48 hours before check-in",
    children: "Children of all ages welcome. Kids under 6 stay free.",
    pets: "Pets not allowed",
    smoking: "Non-smoking property",
  },
};

export interface MealPlan {
  id: string;
  name: string;
  shortCode: string;
  description: string;
  pricePerNight: number;
}

export const mealPlans: MealPlan[] = [
  { id: "ep", name: "Room Only", shortCode: "EP", description: "No meals included", pricePerNight: 0 },
  { id: "cp", name: "Breakfast", shortCode: "CP", description: "Daily breakfast buffet for all guests", pricePerNight: 25 },
  { id: "map", name: "Half Board", shortCode: "MAP", description: "Breakfast + dinner daily", pricePerNight: 55 },
  { id: "ap", name: "Full Board", shortCode: "AP", description: "Breakfast, lunch & dinner daily", pricePerNight: 85 },
];

export const rooms = [
  {
    id: 1,
    name: "Deluxe Ocean View",
    description: "Wake up to panoramic ocean views from your private balcony. Features a king-size bed, rain shower, and premium amenities.",
    size: "45 m²",
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "King Bed",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    ],
    baseRate: 299,
    originalRate: 399,
    currency: "USD",
    highlights: ["Panoramic Ocean View", "Private Balcony", "Rain Shower"],
    bestFor: "Couples",
    inclusions: ["WiFi", "Mini Bar"],
    available: 5,
    popular: true,
    otaRates: { "Booking.com": 349, "Expedia": 339, "Hotels.com": 345 },
  },
  {
    id: 2,
    name: "Premium Suite",
    description: "Spacious suite with separate living area, ocean-facing terrace, and a luxurious soaking tub with sunset views.",
    size: "72 m²",
    maxGuests: 3,
    maxAdults: 3,
    maxChildren: 1,
    bedType: "King Bed + Sofa Bed",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    ],
    baseRate: 499,
    originalRate: 649,
    currency: "USD",
    highlights: ["Separate Living Area", "Ocean Terrace", "Soaking Tub"],
    bestFor: "Honeymooners",
    inclusions: ["WiFi", "Mini Bar", "Spa Credit $50", "Late Checkout"],
    available: 3,
    popular: false,
    otaRates: { "Booking.com": 589, "Expedia": 569, "Hotels.com": 579 },
  },
  {
    id: 3,
    name: "Garden Villa",
    description: "Private villa surrounded by tropical gardens with a plunge pool, outdoor shower, and direct beach access.",
    size: "95 m²",
    maxGuests: 4,
    maxAdults: 4,
    maxChildren: 2,
    bedType: "King Bed + Twin Beds",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80",
      "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
    ],
    baseRate: 749,
    originalRate: 899,
    currency: "USD",
    highlights: ["Private Plunge Pool", "Tropical Garden", "Beach Access"],
    bestFor: "Families",
    inclusions: ["WiFi", "Mini Bar", "Spa Credit $100", "Airport Transfer", "Late Checkout"],
    available: 2,
    popular: false,
    otaRates: { "Booking.com": 849, "Expedia": 829, "Hotels.com": 839 },
  },
  {
    id: 4,
    name: "Overwater Bungalow",
    description: "The ultimate Maldives experience. Glass floor panels, private deck with ladder to the lagoon, and butler service.",
    size: "110 m²",
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 0,
    bedType: "King Bed",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1200&q=80",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    ],
    baseRate: 1199,
    originalRate: 1499,
    currency: "USD",
    highlights: ["Glass Floor Panels", "Private Lagoon Deck", "Butler Service"],
    bestFor: "Couples",
    inclusions: ["All Inclusive", "Butler Service", "Spa Access", "Sunset Cruise", "Airport Transfer"],
    available: 1,
    popular: true,
    otaRates: { "Booking.com": 1399, "Expedia": 1349, "Hotels.com": 1379 },
  },
];

export const reviews = [
  { name: "Sarah M.", country: "United States", rating: 5, text: "Absolutely breathtaking. The overwater bungalow exceeded every expectation. Staff remembered our names from day one.", date: "2 weeks ago", avatar: "SM" },
  { name: "James L.", country: "United Kingdom", rating: 5, text: "Best hotel experience we've ever had. The direct booking perks were worth it — free upgrade and late checkout made our trip.", date: "1 month ago", avatar: "JL" },
  { name: "Yuki T.", country: "Japan", rating: 5, text: "Impeccable service and stunning views. The spa was world-class. Already planning our return visit.", date: "1 month ago", avatar: "YT" },
  { name: "Marco R.", country: "Italy", rating: 4, text: "Beautiful property with amazing food. The garden villa was perfect for our family. Kids loved the beach activities.", date: "2 months ago", avatar: "MR" },
  { name: "Priya K.", country: "India", rating: 5, text: "From the seamless check-in to the sunset cruise, everything was perfect. The booking process was so transparent — no hidden fees.", date: "3 weeks ago", avatar: "PK" },
];

export const addOns = [
  { id: 1, name: "Romantic Dinner on the Beach", price: 150, per: "couple", icon: "heart", popular: true, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", description: "A candlelit dinner for two on the white sand beach with a curated 5-course menu and champagne." },
  { id: 2, name: "Sunset Dolphin Cruise", price: 85, per: "person", icon: "ship", popular: true, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", description: "Sail into the sunset on a private catamaran and watch dolphins play in the Indian Ocean." },
  { id: 3, name: "Couples Spa Package", price: 200, per: "couple", icon: "sparkles", popular: false, image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80", description: "90-minute couples massage with aromatherapy, followed by a private jacuzzi session." },
  { id: 4, name: "Snorkeling Adventure", price: 65, per: "person", icon: "fish", popular: false, image: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600&q=80", description: "Guided snorkeling trip to the house reef with equipment provided. Spot turtles and rays." },
  { id: 5, name: "Airport Speedboat Transfer", price: 120, per: "trip", icon: "plane", popular: true, image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80", description: "Private speedboat transfer from Velana International Airport directly to the resort." },
  { id: 6, name: "Private Photography Session", price: 250, per: "session", icon: "camera", popular: false, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", description: "1-hour professional photoshoot at the most scenic spots around the resort." },
];

export const calendarRates: Record<string, { rate: number; available: boolean; special?: string }> = {};
const baseDate = new Date(2026, 2, 1);
for (let i = 0; i < 60; i++) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + i);
  const key = d.toISOString().split("T")[0];
  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
  const rate = isWeekend ? 349 : 299;
  const available = Math.random() > 0.1;
  const special = i >= 10 && i <= 17 ? "Early Bird 20% Off" : undefined;
  calendarRates[key] = { rate, available, special };
}

export const socialProofEvents = [
  { name: "A guest from New York", action: "just booked a Deluxe Ocean View", time: "2 min ago" },
  { name: "A couple from London", action: "just booked the Overwater Bungalow", time: "5 min ago" },
  { name: "A family from Tokyo", action: "just booked a Garden Villa", time: "8 min ago" },
  { name: "A traveler from Dubai", action: "just booked a Premium Suite", time: "12 min ago" },
  { name: "A guest from Sydney", action: "is viewing rooms right now", time: "just now" },
];
