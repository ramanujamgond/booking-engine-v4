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
  {
    id: 5,
    name: "Presidential Suite",
    description: "The crown jewel of Grand Hotel Paradise. Two bedrooms, private infinity pool, personal chef, and panoramic ocean views from every room.",
    size: "180 m²",
    maxGuests: 4,
    maxAdults: 4,
    maxChildren: 2,
    bedType: "2 King Beds",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    ],
    baseRate: 2499,
    originalRate: 2999,
    currency: "USD",
    highlights: ["Private Infinity Pool", "Personal Chef", "Two Bedrooms"],
    bestFor: "VIP Guests",
    inclusions: ["All Inclusive", "Butler Service", "Spa Access", "Sunset Cruise", "Airport Transfer", "Private Chef"],
    available: 0,
    nextAvailableDates: ["Mar 8", "Mar 12", "Mar 19"],
    popular: false,
    otaRates: { "Booking.com": 2899, "Expedia": 2799, "Hotels.com": 2849 },
  },
];

export const reviews = [
  { name: "Sarah M.", country: "United States", rating: 5, text: "Absolutely breathtaking. The overwater bungalow exceeded every expectation. Staff remembered our names from day one.", date: "2 weeks ago", avatar: "SM" },
  { name: "James L.", country: "United Kingdom", rating: 5, text: "Best hotel experience we've ever had. The direct booking perks were worth it — free upgrade and late checkout made our trip.", date: "1 month ago", avatar: "JL" },
  { name: "Yuki T.", country: "Japan", rating: 5, text: "Impeccable service and stunning views. The spa was world-class. Already planning our return visit.", date: "1 month ago", avatar: "YT" },
  { name: "Marco R.", country: "Italy", rating: 4, text: "Beautiful property with amazing food. The garden villa was perfect for our family. Kids loved the beach activities.", date: "2 months ago", avatar: "MR" },
  { name: "Priya K.", country: "India", rating: 5, text: "From the seamless check-in to the sunset cruise, everything was perfect. The booking process was so transparent — no hidden fees.", date: "3 weeks ago", avatar: "PK" },
];

// Extended reviews for the reviews page
export interface DetailedReview {
  id: string;
  guestName: string;
  guestCountry: string;
  avatar: string;
  rating: number;
  date: string;
  reviewText: string;
  verifiedBooking: boolean;
  travelerType?: string;
  hotelResponse?: {
    text: string;
    date: string;
    responderName: string;
  };
}

export const detailedReviews: DetailedReview[] = [
  {
    id: "rev-001",
    guestName: "Sarah M.",
    guestCountry: "United States",
    avatar: "SM",
    rating: 5,
    date: "2 weeks ago",
    reviewText: "Absolutely breathtaking. The overwater bungalow exceeded every expectation. Staff remembered our names from day one. The glass floor panels were magical, and watching the fish swim beneath us during breakfast was unforgettable. The butler service was impeccable without being intrusive.",
    verifiedBooking: true,
    travelerType: "Couple",
    hotelResponse: {
      text: "Thank you Sarah! We're thrilled you enjoyed your stay in our overwater bungalow. It was our pleasure to make your experience memorable. We look forward to welcoming you back soon!",
      date: "1 week ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-002",
    guestName: "James L.",
    guestCountry: "United Kingdom",
    avatar: "JL",
    rating: 5,
    date: "1 month ago",
    reviewText: "Best hotel experience we've ever had. The direct booking perks were worth it — free upgrade and late checkout made our trip. The Premium Suite was spacious and beautifully designed. The sunset views from our terrace were spectacular every evening.",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "rev-003",
    guestName: "Yuki T.",
    guestCountry: "Japan",
    avatar: "YT",
    rating: 5,
    date: "1 month ago",
    reviewText: "Impeccable service and stunning views. The spa was world-class. Already planning our return visit. The attention to detail in every aspect of the resort is remarkable. The staff went above and beyond to ensure our comfort.",
    verifiedBooking: true,
    travelerType: "Solo",
    hotelResponse: {
      text: "Thank you for your wonderful review, Yuki! We're delighted you enjoyed our spa and the overall experience. We can't wait to welcome you back!",
      date: "3 weeks ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-004",
    guestName: "Marco R.",
    guestCountry: "Italy",
    avatar: "MR",
    rating: 4,
    date: "2 months ago",
    reviewText: "Beautiful property with amazing food. The garden villa was perfect for our family. Kids loved the beach activities and the kids' club. Only minor issue was the WiFi was a bit slow in our villa, but everything else was fantastic.",
    verifiedBooking: true,
    travelerType: "Family",
    hotelResponse: {
      text: "Thank you Marco! We're so glad your family enjoyed the garden villa and our kids' activities. We apologize for the WiFi issue and have since upgraded our network. We hope to see you again soon!",
      date: "2 months ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-005",
    guestName: "Priya K.",
    guestCountry: "India",
    avatar: "PK",
    rating: 5,
    date: "3 weeks ago",
    reviewText: "From the seamless check-in to the sunset cruise, everything was perfect. The booking process was so transparent — no hidden fees. The romantic dinner on the beach was the highlight of our honeymoon. Highly recommend!",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "rev-006",
    guestName: "Emma W.",
    guestCountry: "Australia",
    avatar: "EW",
    rating: 5,
    date: "1 week ago",
    reviewText: "Paradise found! The Deluxe Ocean View room was stunning. Waking up to the sound of waves and that view was incredible. The staff were so friendly and helpful. The snorkeling trip was amazing — saw turtles and so many colorful fish!",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "rev-007",
    guestName: "Michael B.",
    guestCountry: "Canada",
    avatar: "MB",
    rating: 5,
    date: "2 weeks ago",
    reviewText: "Exceeded all expectations. The Presidential Suite was absolutely luxurious. Having a personal chef was a game-changer. The private infinity pool and the views were breathtaking. Worth every penny for our anniversary celebration.",
    verifiedBooking: true,
    travelerType: "Couple",
    hotelResponse: {
      text: "Happy Anniversary, Michael! We're honored you chose us for such a special occasion. Thank you for your kind words about our Presidential Suite and chef service!",
      date: "1 week ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-008",
    guestName: "Sophie L.",
    guestCountry: "France",
    avatar: "SL",
    rating: 4,
    date: "3 weeks ago",
    reviewText: "Lovely resort with excellent facilities. The beach is pristine and the water is crystal clear. Food at all restaurants was delicious. Only wish the spa had more availability — it was fully booked most days. Would definitely return!",
    verifiedBooking: true,
    travelerType: "Solo",
  },
  {
    id: "rev-009",
    guestName: "David K.",
    guestCountry: "Germany",
    avatar: "DK",
    rating: 5,
    date: "1 month ago",
    reviewText: "Perfect family vacation! The Garden Villa had plenty of space for our family of four. Kids loved the kids' club and the beach activities. The staff were wonderful with children. The full board meal plan was great value and the food was excellent.",
    verifiedBooking: true,
    travelerType: "Family",
  },
  {
    id: "rev-010",
    guestName: "Lisa M.",
    guestCountry: "United States",
    avatar: "LM",
    rating: 5,
    date: "4 weeks ago",
    reviewText: "Absolutely magical honeymoon destination. The overwater bungalow was a dream come true. The sunset cruise and couples spa package were incredible. Every detail was perfect. Thank you for making our honeymoon so special!",
    verifiedBooking: true,
    travelerType: "Couple",
    hotelResponse: {
      text: "Congratulations on your marriage, Lisa! We're so happy we could be part of your honeymoon memories. Wishing you both a lifetime of happiness!",
      date: "3 weeks ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-011",
    guestName: "Carlos R.",
    guestCountry: "Spain",
    avatar: "CR",
    rating: 4,
    date: "5 weeks ago",
    reviewText: "Great resort with beautiful rooms and excellent service. The Premium Suite was spacious and comfortable. The underwater restaurant was a unique experience. Beach could use a few more loungers during peak times, but overall a wonderful stay.",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "rev-012",
    guestName: "Anna S.",
    guestCountry: "United Kingdom",
    avatar: "AS",
    rating: 5,
    date: "6 weeks ago",
    reviewText: "Best vacation ever! The staff went above and beyond to make our stay special. The room was immaculate and the view was stunning. Loved the yoga classes on the beach. The whole resort is beautifully maintained. Can't wait to come back!",
    verifiedBooking: true,
    travelerType: "Solo",
  },
  {
    id: "rev-013",
    guestName: "Thomas H.",
    guestCountry: "Germany",
    avatar: "TH",
    rating: 3,
    date: "2 months ago",
    reviewText: "Nice resort but had some issues. The room was good but not as luxurious as expected for the price. Service was friendly but sometimes slow. The location is beautiful though, and the beach is amazing. Food quality was inconsistent.",
    verifiedBooking: true,
    travelerType: "Couple",
    hotelResponse: {
      text: "Thank you for your feedback, Thomas. We apologize that we didn't meet your expectations. We've shared your comments with our team and are working on improvements. We'd love the opportunity to welcome you back.",
      date: "2 months ago",
      responderName: "Grand Hotel Paradise Management",
    },
  },
  {
    id: "rev-014",
    guestName: "Jennifer C.",
    guestCountry: "Canada",
    avatar: "JC",
    rating: 5,
    date: "2 months ago",
    reviewText: "Incredible experience from start to finish. The airport transfer was seamless. Our Garden Villa was perfect for our family. The kids' club kept our children entertained while we enjoyed the spa. Every meal was delicious. Highly recommend!",
    verifiedBooking: true,
    travelerType: "Family",
  },
  {
    id: "rev-015",
    guestName: "Robert P.",
    guestCountry: "Australia",
    avatar: "RP",
    rating: 5,
    date: "3 months ago",
    reviewText: "Outstanding resort! The Deluxe Ocean View room was beautiful. Staff were incredibly attentive and friendly. The snorkeling was fantastic — saw manta rays! The sunset dolphin cruise was a highlight. Everything exceeded our expectations.",
    verifiedBooking: true,
    travelerType: "Couple",
  },
];

export interface AddOnService {
  id: number;
  name: string;
  price: number;
  per: string;
  icon: string;
  popular: boolean;
  image: string;
  description: string;
  category: "Dining" | "Spa" | "Transportation" | "Activities";
  duration: string;
  available: boolean;
  maxQuantity: number;
  included: string[];
  requirements?: string;
}

export const addOns: AddOnService[] = [
  // Dining
  { 
    id: 1, 
    name: "Romantic Dinner on the Beach", 
    price: 150, 
    per: "couple", 
    icon: "heart", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", 
    description: "A candlelit dinner for two on the white sand beach with a curated 5-course menu and champagne.",
    category: "Dining",
    duration: "2.5 hours",
    available: true,
    maxQuantity: 5,
    included: ["5-course menu", "Champagne bottle", "Private setup", "Dedicated server"],
    requirements: "Please inform us of any dietary restrictions 24 hours in advance"
  },
  { 
    id: 2, 
    name: "Underwater Restaurant Experience", 
    price: 350, 
    per: "person", 
    icon: "utensils", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", 
    description: "Dine 5 meters below sea level with 360-degree ocean views. 6-course tasting menu by our Michelin-trained chef.",
    category: "Dining",
    duration: "2.5 hours",
    available: true,
    maxQuantity: 10,
    included: ["6-course tasting menu", "Welcome champagne", "Souvenir photo"],
    requirements: "Smart casual dress code. Children 8+ welcome"
  },
  { 
    id: 3, 
    name: "Private Chef Experience", 
    price: 400, 
    per: "group", 
    icon: "chef-hat", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80", 
    description: "Personal chef prepares a custom menu in your villa. Choose from Maldivian, Asian, or Mediterranean cuisine.",
    category: "Dining",
    duration: "3 hours",
    available: true,
    maxQuantity: 3,
    included: ["Personal chef", "Custom menu", "All ingredients", "Setup & cleanup"],
    requirements: "Book 48 hours in advance. Serves up to 6 people"
  },
  { 
    id: 4, 
    name: "Champagne Breakfast in Bed", 
    price: 80, 
    per: "couple", 
    icon: "coffee", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=600&q=80", 
    description: "Start your day with a luxurious breakfast served in your villa with champagne and fresh tropical fruits.",
    category: "Dining",
    duration: "1 hour",
    available: true,
    maxQuantity: 10,
    included: ["Continental breakfast", "Champagne", "Fresh juice", "Tropical fruits"],
    requirements: "Order by 8 PM the night before"
  },
  { 
    id: 5, 
    name: "Sunset BBQ on Private Island", 
    price: 500, 
    per: "group", 
    icon: "flame", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80", 
    description: "Exclusive BBQ dinner on a private sandbank with fresh seafood, grilled meats, and sunset views.",
    category: "Dining",
    duration: "3 hours",
    available: true,
    maxQuantity: 2,
    included: ["Private island setup", "BBQ dinner", "Boat transfer", "Drinks package"],
    requirements: "Weather dependent. Serves up to 8 people"
  },

  // Spa
  { 
    id: 6, 
    name: "Couples Spa Package", 
    price: 200, 
    per: "couple", 
    icon: "sparkles", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80", 
    description: "90-minute couples massage with aromatherapy, followed by a private jacuzzi session.",
    category: "Spa",
    duration: "2 hours",
    available: true,
    maxQuantity: 5,
    included: ["90-min massage", "Aromatherapy", "Private jacuzzi", "Herbal tea"],
    requirements: "Book 24 hours in advance"
  },
  { 
    id: 7, 
    name: "Overwater Spa Treatment", 
    price: 180, 
    per: "person", 
    icon: "lotus", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80", 
    description: "Signature massage in our overwater spa pavilion with ocean views and sound of waves.",
    category: "Spa",
    duration: "90 minutes",
    available: true,
    maxQuantity: 8,
    included: ["90-min massage", "Ocean view pavilion", "Essential oils", "Refreshments"],
    requirements: "Arrive 15 minutes early"
  },
  { 
    id: 8, 
    name: "Sunrise Yoga & Meditation", 
    price: 45, 
    per: "person", 
    icon: "sun", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80", 
    description: "Beachfront yoga session at sunrise with certified instructor. All levels welcome.",
    category: "Spa",
    duration: "1 hour",
    available: true,
    maxQuantity: 15,
    included: ["Yoga mat", "Props", "Herbal tea", "Towel"],
    requirements: "Wear comfortable clothing"
  },
  { 
    id: 9, 
    name: "Ayurvedic Wellness Package", 
    price: 320, 
    per: "person", 
    icon: "leaf", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80", 
    description: "Traditional Ayurvedic treatment including consultation, massage, and herbal therapy.",
    category: "Spa",
    duration: "3 hours",
    available: true,
    maxQuantity: 4,
    included: ["Consultation", "Abhyanga massage", "Herbal therapy", "Wellness tea"],
    requirements: "Consultation required. Book 48 hours in advance"
  },
  { 
    id: 10, 
    name: "Facial & Body Scrub", 
    price: 150, 
    per: "person", 
    icon: "droplet", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80", 
    description: "Rejuvenating facial and full-body scrub using natural ingredients and essential oils.",
    category: "Spa",
    duration: "90 minutes",
    available: true,
    maxQuantity: 6,
    included: ["Facial treatment", "Body scrub", "Moisturizer", "Refreshments"],
    requirements: "Suitable for all skin types"
  },

  // Transportation
  { 
    id: 11, 
    name: "Airport Speedboat Transfer", 
    price: 120, 
    per: "trip", 
    icon: "plane", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80", 
    description: "Private speedboat transfer from Velana International Airport directly to the resort.",
    category: "Transportation",
    duration: "25 minutes",
    available: true,
    maxQuantity: 10,
    included: ["Private speedboat", "Captain & crew", "Life jackets", "Luggage handling"],
    requirements: "Provide flight details 24 hours in advance"
  },
  { 
    id: 12, 
    name: "Seaplane Transfer", 
    price: 350, 
    per: "person", 
    icon: "plane-departure", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&q=80", 
    description: "Scenic seaplane transfer with aerial views of the Maldivian atolls.",
    category: "Transportation",
    duration: "45 minutes",
    available: true,
    maxQuantity: 8,
    included: ["Seaplane flight", "Aerial views", "Luggage allowance 20kg", "Refreshments"],
    requirements: "Daylight hours only. Weight restrictions apply"
  },
  { 
    id: 13, 
    name: "Private Yacht Charter", 
    price: 800, 
    per: "day", 
    icon: "anchor", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=600&q=80", 
    description: "Full-day private yacht charter with captain and crew. Explore nearby islands and reefs.",
    category: "Transportation",
    duration: "8 hours",
    available: true,
    maxQuantity: 2,
    included: ["Private yacht", "Captain & crew", "Snorkel gear", "Lunch & drinks"],
    requirements: "Book 72 hours in advance. Up to 12 guests"
  },
  { 
    id: 14, 
    name: "Island Hopping Tour", 
    price: 220, 
    per: "person", 
    icon: "map", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80", 
    description: "Visit 3 local islands, experience Maldivian culture, and enjoy a beach BBQ lunch.",
    category: "Transportation",
    duration: "Full day",
    available: true,
    maxQuantity: 15,
    included: ["Boat transfers", "Island tours", "BBQ lunch", "Guide"],
    requirements: "Modest dress for island visits"
  },

  // Activities
  { 
    id: 15, 
    name: "Sunset Dolphin Cruise", 
    price: 85, 
    per: "person", 
    icon: "ship", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", 
    description: "Sail into the sunset on a private catamaran and watch dolphins play in the Indian Ocean.",
    category: "Activities",
    duration: "2 hours",
    available: true,
    maxQuantity: 20,
    included: ["Catamaran cruise", "Dolphin watching", "Drinks", "Snacks"],
    requirements: "Weather dependent"
  },
  { 
    id: 16, 
    name: "Snorkeling Adventure", 
    price: 65, 
    per: "person", 
    icon: "fish", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600&q=80", 
    description: "Guided snorkeling trip to the house reef with equipment provided. Spot turtles and rays.",
    category: "Activities",
    duration: "1.5 hours",
    available: true,
    maxQuantity: 12,
    included: ["Snorkel gear", "Life jacket", "Guide", "Underwater photos"],
    requirements: "Basic swimming ability required"
  },
  { 
    id: 17, 
    name: "Scuba Diving Experience", 
    price: 150, 
    per: "person", 
    icon: "waves", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80", 
    description: "Discover scuba diving with a certified instructor. No experience needed.",
    category: "Activities",
    duration: "3 hours",
    available: true,
    maxQuantity: 6,
    included: ["All equipment", "Instructor", "Boat transfer", "Certificate"],
    requirements: "Medical form required. Age 10+"
  },
  { 
    id: 18, 
    name: "Private Photography Session", 
    price: 250, 
    per: "session", 
    icon: "camera", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", 
    description: "1-hour professional photoshoot at the most scenic spots around the resort.",
    category: "Activities",
    duration: "1 hour",
    available: true,
    maxQuantity: 5,
    included: ["Professional photographer", "50+ edited photos", "Online gallery", "Print rights"],
    requirements: "Book 48 hours in advance"
  },
  { 
    id: 19, 
    name: "Jet Ski Adventure", 
    price: 120, 
    per: "person", 
    icon: "zap", 
    popular: true, 
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80", 
    description: "Thrilling jet ski ride around the lagoon with safety briefing and equipment.",
    category: "Activities",
    duration: "30 minutes",
    available: true,
    maxQuantity: 8,
    included: ["Jet ski rental", "Safety gear", "Briefing", "Guide"],
    requirements: "Age 16+. Valid ID required"
  },
  { 
    id: 20, 
    name: "Fishing Trip", 
    price: 95, 
    per: "person", 
    icon: "anchor", 
    popular: false, 
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", 
    description: "Traditional Maldivian fishing experience at sunset. Catch your dinner!",
    category: "Activities",
    duration: "2 hours",
    available: true,
    maxQuantity: 10,
    included: ["Fishing gear", "Bait", "Boat", "Guide", "Fish preparation"],
    requirements: "Suitable for all ages"
  },
];

export const calendarRates: Record<string, { rate: number; available: boolean; special?: string }> = {};
const baseDate = new Date(2026, 1, 1);
for (let i = 0; i < 365; i++) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + i);
  const key = d.toISOString().split("T")[0];
  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
  const rate = isWeekend ? 349 : 299;
  const available = Math.random() > 0.05;
  const month = d.getMonth();
  const special = (month === 2 && d.getDate() >= 10 && d.getDate() <= 17) ? "Early Bird 20% Off" : undefined;
  calendarRates[key] = { rate, available, special };
}

export const socialProofEvents = [
  { name: "A guest from New York", action: "just booked a Deluxe Ocean View", time: "2 min ago" },
  { name: "A couple from London", action: "just booked the Overwater Bungalow", time: "5 min ago" },
  { name: "A family from Tokyo", action: "just booked a Garden Villa", time: "8 min ago" },
  { name: "A traveler from Dubai", action: "just booked a Premium Suite", time: "12 min ago" },
  { name: "A guest from Sydney", action: "is viewing rooms right now", time: "just now" },
];

export const packages = [
  {
    id: 1,
    name: "Romantic Escape",
    tagline: "3 nights of pure romance",
    description: "Overwater Bungalow with candlelit beach dinner, couples spa, sunset cruise, and champagne on arrival.",
    nights: 3,
    roomType: "Overwater Bungalow",
    price: 4299,
    originalPrice: 5200,
    perNight: 1433,
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1200&q=80",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    ],
    includes: ["Overwater Bungalow", "Beach Dinner for 2", "Couples Spa", "Sunset Cruise", "Champagne", "Late Checkout"],
    excludes: ["Airfare", "Travel Insurance", "Personal Expenses"],
    badge: "Most Popular",
    maxGuests: 2,
    category: "Romantic",
    rating: 4.9,
    reviewCount: 342,
    bookingCount: 1250,
    terms: "Free cancellation up to 7 days before arrival. 50% refund for cancellations 3-7 days before. No refund within 3 days of arrival.",
  },
  {
    id: 2,
    name: "Family Fun Week",
    tagline: "7 nights of adventure for the whole family",
    description: "Garden Villa with kids activities, snorkeling trip, full board meals, and airport transfers included.",
    nights: 7,
    roomType: "Garden Villa",
    price: 6499,
    originalPrice: 8100,
    perNight: 928,
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80",
      "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
    ],
    includes: ["Garden Villa", "Full Board", "Kids Club Access", "Snorkeling Trip", "Airport Transfer", "Family Photoshoot"],
    excludes: ["Spa Services", "Premium Beverages", "Excursions not listed"],
    badge: "Best Value",
    maxGuests: 4,
    category: "Family",
    rating: 4.8,
    reviewCount: 289,
    bookingCount: 980,
    terms: "Free cancellation up to 14 days before arrival. 50% refund for cancellations 7-14 days before. No refund within 7 days of arrival.",
  },
  {
    id: 3,
    name: "Wellness Retreat",
    tagline: "5 nights to reset mind & body",
    description: "Premium Suite with daily spa treatments, yoga sessions, healthy cuisine, and meditation classes.",
    nights: 5,
    roomType: "Premium Suite",
    price: 3899,
    originalPrice: 4750,
    perNight: 780,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    ],
    includes: ["Premium Suite", "Daily Spa Treatment", "Yoga Sessions", "Healthy Meal Plan", "Meditation Class", "Wellness Consultation"],
    excludes: ["Airfare", "Additional Spa Services", "Alcoholic Beverages"],
    badge: null,
    maxGuests: 2,
    category: "Wellness",
    rating: 4.7,
    reviewCount: 156,
    bookingCount: 520,
    terms: "Free cancellation up to 10 days before arrival. 50% refund for cancellations 5-10 days before. No refund within 5 days of arrival.",
  },
  {
    id: 4,
    name: "Adventure Seeker",
    tagline: "4 nights of thrills & exploration",
    description: "Deluxe Ocean View with diving excursion, jet ski, island hopping, and half board meals.",
    nights: 4,
    roomType: "Deluxe Ocean View",
    price: 2199,
    originalPrice: 2800,
    perNight: 550,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80",
    ],
    includes: ["Deluxe Ocean View", "Diving Excursion", "Jet Ski Session", "Island Hopping", "Half Board", "Snorkeling Gear"],
    excludes: ["Airfare", "Full Board Upgrade", "Additional Water Sports"],
    badge: null,
    maxGuests: 2,
    category: "Adventure",
    rating: 4.6,
    reviewCount: 198,
    bookingCount: 670,
    terms: "Free cancellation up to 7 days before arrival. 50% refund for cancellations 3-7 days before. No refund within 3 days of arrival.",
  },
  {
    id: 5,
    name: "Honeymoon Bliss",
    tagline: "5 nights of unforgettable romance",
    description: "Presidential Suite with private pool, butler service, romantic experiences, and all-inclusive dining.",
    nights: 5,
    roomType: "Presidential Suite",
    price: 8999,
    originalPrice: 11500,
    perNight: 1800,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    ],
    includes: ["Presidential Suite", "Butler Service", "Private Pool", "Beach Dinner", "Couples Spa", "Champagne & Roses", "Airport Transfer", "All Inclusive"],
    excludes: ["Airfare", "Travel Insurance"],
    badge: "Luxury",
    maxGuests: 2,
    category: "Romantic",
    rating: 5.0,
    reviewCount: 89,
    bookingCount: 245,
    terms: "Free cancellation up to 14 days before arrival. 50% refund for cancellations 7-14 days before. No refund within 7 days of arrival.",
  },
  {
    id: 6,
    name: "Dive & Discover",
    tagline: "6 nights of underwater exploration",
    description: "Premium Suite with daily diving, PADI certification course, marine biology tour, and full board.",
    nights: 6,
    roomType: "Premium Suite",
    price: 4599,
    originalPrice: 5800,
    perNight: 767,
    image: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80",
      "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1200&q=80",
    ],
    includes: ["Premium Suite", "PADI Course", "Daily Diving", "Marine Biology Tour", "Full Board", "Diving Equipment", "Underwater Photography"],
    excludes: ["Airfare", "Spa Services", "Additional Excursions"],
    badge: null,
    maxGuests: 2,
    category: "Adventure",
    rating: 4.8,
    reviewCount: 134,
    bookingCount: 410,
    terms: "Free cancellation up to 10 days before arrival. 50% refund for cancellations 5-10 days before. No refund within 5 days of arrival.",
  },
  {
    id: 7,
    name: "Spa & Serenity",
    tagline: "4 nights of pure relaxation",
    description: "Deluxe Ocean View with unlimited spa access, daily treatments, yoga, and healthy gourmet meals.",
    nights: 4,
    roomType: "Deluxe Ocean View",
    price: 2899,
    originalPrice: 3600,
    perNight: 725,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
    ],
    includes: ["Deluxe Ocean View", "Unlimited Spa Access", "Daily Massage", "Yoga Classes", "Healthy Meal Plan", "Meditation Sessions"],
    excludes: ["Airfare", "Premium Spa Treatments", "Alcoholic Beverages"],
    badge: null,
    maxGuests: 2,
    category: "Wellness",
    rating: 4.7,
    reviewCount: 112,
    bookingCount: 380,
    terms: "Free cancellation up to 7 days before arrival. 50% refund for cancellations 3-7 days before. No refund within 3 days of arrival.",
  },
  {
    id: 8,
    name: "Kids Paradise",
    tagline: "5 nights of family memories",
    description: "Two Garden Villas with kids club, water park access, family activities, and all-inclusive dining.",
    nights: 5,
    roomType: "Garden Villa x2",
    price: 5299,
    originalPrice: 6800,
    perNight: 1060,
    image: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&q=80",
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
    ],
    includes: ["2 Garden Villas", "Kids Club", "Water Park Access", "Family Activities", "All Inclusive", "Babysitting Service", "Family Photoshoot"],
    excludes: ["Airfare", "Spa Services", "Premium Excursions"],
    badge: null,
    maxGuests: 8,
    category: "Family",
    rating: 4.9,
    reviewCount: 201,
    bookingCount: 720,
    terms: "Free cancellation up to 14 days before arrival. 50% refund for cancellations 7-14 days before. No refund within 7 days of arrival.",
  },
];

// ============================================
// TOUR PACKAGES (Multi-day destination experiences)
// ============================================

export interface TourPackage {
  id: number;
  name: string;
  tagline: string;
  description: string;
  duration: string; // e.g., "5 Days / 4 Nights"
  days: number;
  nights: number;
  theme: 'Adventure' | 'Cultural' | 'Pilgrimage' | 'Romantic' | 'Family' | 'Wellness' | 'Wildlife' | 'Beach';
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  pricePerPerson: number;
  originalPrice: number;
  groupDiscounts: {
    solo: number; // surcharge
    couple: number; // base price
    smallGroup: number; // 3-4 persons discount %
    group: number; // 5-8 persons discount %
    largeGroup: number; // 9+ persons discount %
  };
  childPrice: number; // with bed
  infantPrice: number; // 0-2 years
  image: string;
  gallery: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: {
      time: string;
      activity: string;
      duration: string;
      description: string;
      optional?: boolean;
      additionalCost?: number;
    }[];
    meals: {
      breakfast: boolean;
      lunch: boolean;
      dinner: boolean;
    };
    accommodation: {
      hotelName: string;
      hotelCategory: string;
      roomType: string;
      location: string;
      amenities?: string[];
      images?: string[];
    } | null;
    distanceTraveled?: string;
    placesVisited?: string[];
  }[];
  accommodation: {
    hotels: string[];
    category: string;
    roomTypes: string[];
    upgradeAvailable: boolean;
    hotelDetails?: {
      name: string;
      category: string;
      location: string;
      amenities: string[];
      images: string[];
      distanceFromAttraction?: string;
    }[];
  };
  transportation: {
    type: string;
    acAvailable: boolean;
    pickupLocations: string[];
    dropLocations: string[];
    vehicleDetails?: {
      type: string;
      capacity: string;
      features: string[];
    };
  };
  meals: {
    totalBreakfast: number;
    totalLunch: number;
    totalDinner: number;
    mealTypes: string[];
    dietaryOptions: string[];
    sampleMenu?: {
      day: number;
      meal: string;
      items: string[];
    }[];
  };
  guide: {
    included: boolean;
    languages: string[];
    type: 'Private' | 'Shared';
    guideDetails?: {
      name?: string;
      experience?: string;
      specialization?: string;
      bio?: string;
    };
  };
  departureDates: string[];
  availableSeats: number;
  minGroupSize: number;
  maxGroupSize: number;
  rating: number;
  reviewCount: number;
  bookingCount: number;
  badge: string | null;
  bestTimeToVisit: string;
  idealFor: string[];
  minAge: number;
  cancellationPolicy: string;
  departureCity: string;
  destination: string;
  destinationsVisited?: string[]; // List of all cities/places covered
  totalDistance?: string; // Total distance covered in the tour
  physicalFitnessRequired?: string;
  whatMakesSpecial?: string[]; // Unique selling points
  faqs?: {
    question: string;
    answer: string;
  }[];
  reviews?: {
    id: number;
    userName: string;
    userPhoto?: string;
    rating: number;
    date: string;
    travelType: 'Solo' | 'Couple' | 'Family' | 'Friends';
    verified: boolean;
    title: string;
    comment: string;
    helpful: number;
    photos?: string[];
    categoryRatings?: {
      itinerary: number;
      accommodation: number;
      food: number;
      transportation: number;
      guide: number;
      valueForMoney: number;
    };
  }[];
  customizationOptions?: {
    hotelUpgrade: {
      available: boolean;
      from: string;
      to: string;
      additionalCost: number;
    };
    extraNights: {
      available: boolean;
      pricePerNight: number;
    };
    privateGuide: {
      available: boolean;
      additionalCost: number;
    };
    flightInclusion: {
      available: boolean;
      estimatedCost: number;
    };
  };
}

export const tourPackages: TourPackage[] = [
  {
    id: 1,
    name: "Maldives Island Paradise",
    tagline: "5 Days of tropical bliss with island hopping",
    description: "Experience the ultimate Maldivian adventure with pristine beaches, crystal-clear waters, and unforgettable underwater experiences. This carefully curated tour takes you through multiple islands, offering a perfect blend of relaxation and adventure.",
    duration: "5 Days / 4 Nights",
    days: 5,
    nights: 4,
    theme: 'Beach',
    difficulty: 'Easy',
    pricePerPerson: 2499,
    originalPrice: 3200,
    groupDiscounts: {
      solo: 500,
      couple: 0,
      smallGroup: 10,
      group: 15,
      largeGroup: 20,
    },
    childPrice: 1499,
    infantPrice: 299,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1200&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80",
      "https://images.unsplash.com/photo-1590523278191-995cbcda646b?w=1200&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    ],
    highlights: [
      "Visit 3 stunning islands with unique characteristics",
      "Snorkeling at world-famous coral reefs",
      "Sunset dolphin cruise",
      "Traditional Maldivian cultural experience",
      "Water sports activities included",
      "Beachfront accommodation on all islands",
    ],
    inclusions: [
      "4 nights accommodation in 4-star beach resorts",
      "Daily breakfast, 3 lunches, 3 dinners",
      "Speedboat transfers between islands",
      "Snorkeling equipment and guided tour",
      "Sunset dolphin watching cruise",
      "Island hopping tour",
      "Water sports (kayaking, paddleboarding)",
      "Cultural village visit",
      "Professional tour guide",
      "All entry fees and permits",
    ],
    exclusions: [
      "International flights to/from Maldives",
      "Travel insurance",
      "Scuba diving (available as add-on)",
      "Alcoholic beverages",
      "Personal expenses and tips",
      "Spa treatments",
      "Optional activities not mentioned",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Malé City Tour",
        description: "Welcome to the Maldives! Upon arrival at Velana International Airport, meet your guide and transfer to your hotel in Malé. After check-in and refreshments, embark on a guided city tour.",
        activities: [
          {
            time: "14:00",
            activity: "Airport Pickup & Hotel Check-in",
            duration: "1 hour",
            description: "Meet and greet at airport, transfer to hotel in Malé city",
          },
          {
            time: "16:00",
            activity: "Malé City Tour",
            duration: "2 hours",
            description: "Visit Grand Friday Mosque, Sultan Park, Fish Market, and local bazaars",
          },
          {
            time: "19:00",
            activity: "Welcome Dinner",
            duration: "1.5 hours",
            description: "Traditional Maldivian cuisine at beachfront restaurant",
          },
        ],
        meals: { breakfast: false, lunch: false, dinner: true },
        accommodation: {
          hotelName: "Malé Beach Hotel",
          hotelCategory: "4-Star",
          roomType: "Deluxe Ocean View",
          location: "Malé City",
        },
        distanceTraveled: "Airport to Hotel: 15 km",
      },
      {
        day: 2,
        title: "Island Hopping & Snorkeling Adventure",
        description: "After breakfast, take a speedboat to explore nearby local islands. Experience authentic Maldivian culture, pristine beaches, and incredible snorkeling spots.",
        activities: [
          {
            time: "09:00",
            activity: "Speedboat to Local Islands",
            duration: "1 hour",
            description: "Scenic speedboat ride through turquoise waters",
          },
          {
            time: "10:30",
            activity: "Snorkeling at Coral Reef",
            duration: "2 hours",
            description: "Guided snorkeling with tropical fish, sea turtles, and vibrant corals",
          },
          {
            time: "13:00",
            activity: "Beach BBQ Lunch",
            duration: "1.5 hours",
            description: "Fresh seafood BBQ on a pristine sandbank",
          },
          {
            time: "15:00",
            activity: "Local Island Village Tour",
            duration: "2 hours",
            description: "Visit traditional Maldivian village, meet locals, see handicrafts",
          },
          {
            time: "18:00",
            activity: "Sunset Beach Time",
            duration: "1 hour",
            description: "Relax on the beach and watch the spectacular sunset",
          },
        ],
        meals: { breakfast: true, lunch: true, dinner: true },
        accommodation: {
          hotelName: "Island Paradise Resort",
          hotelCategory: "4-Star",
          roomType: "Beach Villa",
          location: "Maafushi Island",
        },
        distanceTraveled: "Malé to Maafushi: 27 km by speedboat",
      },
      {
        day: 3,
        title: "Water Sports & Dolphin Cruise",
        description: "Enjoy a full day of water activities including kayaking, paddleboarding, and an unforgettable sunset dolphin watching cruise.",
        activities: [
          {
            time: "09:00",
            activity: "Water Sports Session",
            duration: "3 hours",
            description: "Kayaking, stand-up paddleboarding, and beach volleyball",
          },
          {
            time: "13:00",
            activity: "Lunch at Resort",
            duration: "1 hour",
            description: "International buffet with ocean views",
          },
          {
            time: "14:30",
            activity: "Free Time / Optional Activities",
            duration: "2.5 hours",
            description: "Relax at the beach, spa treatments (extra cost), or explore the island",
          },
          {
            time: "17:00",
            activity: "Sunset Dolphin Cruise",
            duration: "2 hours",
            description: "Traditional dhoni boat cruise to spot wild dolphins at sunset",
          },
          {
            time: "20:00",
            activity: "Seafood Dinner",
            duration: "1.5 hours",
            description: "Fresh catch of the day at beachfront restaurant",
          },
        ],
        meals: { breakfast: true, lunch: true, dinner: true },
        accommodation: {
          hotelName: "Island Paradise Resort",
          hotelCategory: "4-Star",
          roomType: "Beach Villa",
          location: "Maafushi Island",
        },
      },
      {
        day: 4,
        title: "Sandbank Picnic & Cultural Experience",
        description: "Visit a pristine sandbank for a private picnic, followed by a cultural evening with traditional Bodu Beru performance.",
        activities: [
          {
            time: "10:00",
            activity: "Sandbank Excursion",
            duration: "3 hours",
            description: "Private sandbank visit with swimming, sunbathing, and photo opportunities",
          },
          {
            time: "13:00",
            activity: "Picnic Lunch on Sandbank",
            duration: "1 hour",
            description: "Gourmet picnic basket with tropical fruits and refreshments",
          },
          {
            time: "15:00",
            activity: "Return & Free Time",
            duration: "2 hours",
            description: "Relax at resort or explore local shops",
          },
          {
            time: "18:00",
            activity: "Traditional Bodu Beru Performance",
            duration: "1 hour",
            description: "Experience authentic Maldivian drumming and dance",
          },
          {
            time: "19:30",
            activity: "Farewell Dinner",
            duration: "1.5 hours",
            description: "Special farewell dinner with live music",
          },
        ],
        meals: { breakfast: true, lunch: true, dinner: true },
        accommodation: {
          hotelName: "Island Paradise Resort",
          hotelCategory: "4-Star",
          roomType: "Beach Villa",
          location: "Maafushi Island",
        },
      },
      {
        day: 5,
        title: "Departure",
        description: "After breakfast, check out and transfer to the airport for your onward journey. Take home unforgettable memories of the Maldives!",
        activities: [
          {
            time: "08:00",
            activity: "Breakfast & Check-out",
            duration: "1 hour",
            description: "Final breakfast at resort",
          },
          {
            time: "10:00",
            activity: "Speedboat Transfer to Airport",
            duration: "1.5 hours",
            description: "Scenic transfer back to Velana International Airport",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: false },
        accommodation: null,
        distanceTraveled: "Maafushi to Airport: 27 km by speedboat",
      },
    ],
    accommodation: {
      hotels: ["Malé Beach Hotel", "Island Paradise Resort"],
      category: "4-Star Beach Resorts",
      roomTypes: ["Deluxe Ocean View", "Beach Villa"],
      upgradeAvailable: true,
    },
    transportation: {
      type: "Speedboat",
      acAvailable: false,
      pickupLocations: ["Velana International Airport", "Malé City Hotels"],
      dropLocations: ["Velana International Airport"],
    },
    meals: {
      totalBreakfast: 4,
      totalLunch: 3,
      totalDinner: 4,
      mealTypes: ["Buffet", "À la carte", "BBQ", "Picnic"],
      dietaryOptions: ["Vegetarian", "Vegan", "Halal", "Gluten-free"],
    },
    guide: {
      included: true,
      languages: ["English", "Hindi", "Arabic"],
      type: 'Shared',
    },
    departureDates: [
      "2026-04-15",
      "2026-04-22",
      "2026-04-29",
      "2026-05-06",
      "2026-05-13",
      "2026-05-20",
      "2026-05-27",
      "2026-06-03",
    ],
    availableSeats: 12,
    minGroupSize: 2,
    maxGroupSize: 20,
    rating: 4.8,
    reviewCount: 342,
    bookingCount: 1250,
    badge: "Most Popular",
    bestTimeToVisit: "November to April (dry season)",
    idealFor: ["Couples", "Families", "Friends", "Honeymooners"],
    minAge: 5,
    cancellationPolicy: "Free cancellation up to 14 days before departure. 50% refund for 7-14 days. No refund within 7 days.",
    departureCity: "Malé",
    destination: "Maldives Islands",
  },
  {
    id: 2,
    name: "Kerala Backwaters & Hill Stations",
    tagline: "7 Days exploring God's Own Country",
    description: "Discover the enchanting beauty of Kerala with its serene backwaters, lush tea plantations, and misty hill stations. This comprehensive tour covers the best of Kerala's natural and cultural heritage, from the historic streets of Fort Kochi to the tranquil houseboats of Alleppey.",
    duration: "7 Days / 6 Nights",
    days: 7,
    nights: 6,
    theme: 'Cultural',
    difficulty: 'Easy',
    pricePerPerson: 1899,
    originalPrice: 2500,
    groupDiscounts: {
      solo: 400,
      couple: 0,
      smallGroup: 12,
      group: 18,
      largeGroup: 25,
    },
    childPrice: 999,
    infantPrice: 199,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1200&q=80",
      "https://images.unsplash.com/photo-1588409002681-9d6d5139b0f7?w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&q=80",
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&q=80",
      "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    ],
    highlights: [
      "Houseboat cruise in Alleppey backwaters",
      "Tea plantation tour in Munnar",
      "Kathakali dance performance",
      "Ayurvedic spa experience",
      "Wildlife safari at Periyar",
      "Fort Kochi heritage walk",
    ],
    inclusions: [
      "6 nights accommodation (4-star hotels + houseboat)",
      "Daily breakfast and 4 dinners",
      "AC vehicle for all transfers and sightseeing",
      "Houseboat cruise with meals",
      "All entry fees and permits",
      "Professional English-speaking guide",
      "Kathakali performance tickets",
      "Tea plantation guided tour",
      "Ayurvedic massage session",
    ],
    exclusions: [
      "Flights to/from Kerala",
      "Lunch on most days",
      "Travel insurance",
      "Camera fees at monuments",
      "Personal expenses",
      "Tips and gratuities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kochi",
        description: "Arrive at Cochin International Airport and transfer to your hotel. Evening at leisure to explore the local markets.",
        activities: [
          {
            time: "Flexible",
            activity: "Airport Pickup",
            duration: "1 hour",
            description: "Meet and greet, transfer to hotel in Fort Kochi",
          },
          {
            time: "Evening",
            activity: "Fort Kochi Walk (Optional)",
            duration: "2 hours",
            description: "Explore Chinese fishing nets, spice markets, and colonial architecture",
          },
        ],
        meals: { breakfast: false, lunch: false, dinner: false },
        accommodation: {
          hotelName: "Fort Heritage Hotel",
          hotelCategory: "4-Star Heritage",
          roomType: "Deluxe Room",
          location: "Fort Kochi",
        },
      },
      {
        day: 2,
        title: "Kochi Sightseeing & Kathakali",
        description: "Full day exploring Kochi's rich history and culture, ending with a traditional Kathakali dance performance.",
        activities: [
          {
            time: "09:00",
            activity: "Fort Kochi Heritage Tour",
            duration: "3 hours",
            description: "Visit St. Francis Church, Dutch Palace, Jewish Synagogue, and Chinese fishing nets",
          },
          {
            time: "14:00",
            activity: "Spice Market Visit",
            duration: "1 hour",
            description: "Explore aromatic spice markets and learn about Kerala's spice trade",
          },
          {
            time: "18:00",
            activity: "Kathakali Performance",
            duration: "1.5 hours",
            description: "Watch traditional Kathakali dance-drama with elaborate costumes and makeup",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: true },
        accommodation: {
          hotelName: "Fort Heritage Hotel",
          hotelCategory: "4-Star Heritage",
          roomType: "Deluxe Room",
          location: "Fort Kochi",
        },
        distanceTraveled: "City tour: 25 km",
      },
      {
        day: 3,
        title: "Kochi to Munnar",
        description: "Scenic drive to Munnar through winding roads, waterfalls, and tea estates. En route visit Cheeyappara and Valara waterfalls.",
        activities: [
          {
            time: "08:00",
            activity: "Drive to Munnar",
            duration: "4 hours",
            description: "Scenic mountain drive with photo stops at waterfalls",
          },
          {
            time: "14:00",
            activity: "Check-in & Lunch",
            duration: "2 hours",
            description: "Arrive at Munnar, check-in to hill resort",
          },
          {
            time: "16:00",
            activity: "Tea Museum Visit",
            duration: "1.5 hours",
            description: "Learn about tea processing and history of Munnar's tea industry",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: true },
        accommodation: {
          hotelName: "Munnar Tea Country Resort",
          hotelCategory: "4-Star Hill Resort",
          roomType: "Valley View Room",
          location: "Munnar",
        },
        distanceTraveled: "Kochi to Munnar: 130 km (4 hours)",
      },
      {
        day: 4,
        title: "Munnar Sightseeing",
        description: "Explore Munnar's tea plantations, viewpoints, and natural beauty. Visit Eravikulam National Park and Mattupetty Dam.",
        activities: [
          {
            time: "08:00",
            activity: "Eravikulam National Park",
            duration: "2.5 hours",
            description: "Spot Nilgiri Tahr and enjoy panoramic mountain views",
          },
          {
            time: "11:00",
            activity: "Tea Plantation Walk",
            duration: "2 hours",
            description: "Guided walk through tea gardens, interact with tea pickers",
          },
          {
            time: "15:00",
            activity: "Mattupetty Dam & Echo Point",
            duration: "2 hours",
            description: "Scenic spots with boating options and photography",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: true },
        accommodation: {
          hotelName: "Munnar Tea Country Resort",
          hotelCategory: "4-Star Hill Resort",
          roomType: "Valley View Room",
          location: "Munnar",
        },
        distanceTraveled: "Local sightseeing: 40 km",
      },
      {
        day: 5,
        title: "Munnar to Alleppey - Houseboat Check-in",
        description: "Drive to Alleppey and board your private houseboat for an overnight backwater cruise. Experience village life along the canals.",
        activities: [
          {
            time: "08:00",
            activity: "Drive to Alleppey",
            duration: "4 hours",
            description: "Scenic drive descending from hills to backwaters",
          },
          {
            time: "12:00",
            activity: "Houseboat Check-in",
            duration: "30 minutes",
            description: "Board traditional Kerala houseboat (kettuvallam)",
          },
          {
            time: "12:30",
            activity: "Backwater Cruise",
            duration: "Rest of day",
            description: "Cruise through narrow canals, paddy fields, and villages. Watch sunset from deck.",
          },
        ],
        meals: { breakfast: true, lunch: true, dinner: true },
        accommodation: {
          hotelName: "Premium Houseboat",
          hotelCategory: "Deluxe Houseboat",
          roomType: "AC Bedroom with attached bath",
          location: "Alleppey Backwaters",
        },
        distanceTraveled: "Munnar to Alleppey: 170 km (4 hours)",
      },
      {
        day: 6,
        title: "Houseboat to Kumarakom - Ayurvedic Spa",
        description: "Morning cruise continues, then check out and transfer to Kumarakom. Enjoy an authentic Ayurvedic massage in the evening.",
        activities: [
          {
            time: "08:00",
            activity: "Morning Backwater Cruise",
            duration: "3 hours",
            description: "Continue cruising, watch village life wake up",
          },
          {
            time: "11:00",
            activity: "Check-out & Transfer",
            duration: "1 hour",
            description: "Disembark and transfer to Kumarakom resort",
          },
          {
            time: "16:00",
            activity: "Ayurvedic Spa Session",
            duration: "1.5 hours",
            description: "Traditional Kerala Ayurvedic massage and therapy",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: true },
        accommodation: {
          hotelName: "Kumarakom Lake Resort",
          hotelCategory: "4-Star Lake Resort",
          roomType: "Lake View Room",
          location: "Kumarakom",
        },
        distanceTraveled: "Alleppey to Kumarakom: 32 km",
      },
      {
        day: 7,
        title: "Departure from Kochi",
        description: "After breakfast, transfer to Cochin Airport for your onward journey. Tour ends with beautiful memories of Kerala.",
        activities: [
          {
            time: "08:00",
            activity: "Breakfast & Check-out",
            duration: "1 hour",
            description: "Final breakfast at resort",
          },
          {
            time: "10:00",
            activity: "Transfer to Airport",
            duration: "2 hours",
            description: "Drive to Cochin International Airport",
          },
        ],
        meals: { breakfast: true, lunch: false, dinner: false },
        accommodation: null,
        distanceTraveled: "Kumarakom to Kochi Airport: 85 km (2 hours)",
      },
    ],
    accommodation: {
      hotels: ["Fort Heritage Hotel", "Munnar Tea Country Resort", "Premium Houseboat", "Kumarakom Lake Resort"],
      category: "4-Star Hotels & Deluxe Houseboat",
      roomTypes: ["Deluxe Room", "Valley View Room", "AC Houseboat Bedroom", "Lake View Room"],
      upgradeAvailable: true,
    },
    transportation: {
      type: "AC Sedan/SUV",
      acAvailable: true,
      pickupLocations: ["Cochin International Airport", "Kochi City Hotels"],
      dropLocations: ["Cochin International Airport"],
    },
    meals: {
      totalBreakfast: 6,
      totalLunch: 1,
      totalDinner: 4,
      mealTypes: ["Buffet", "À la carte", "Traditional Kerala cuisine"],
      dietaryOptions: ["Vegetarian", "Vegan", "Jain", "Non-vegetarian"],
    },
    guide: {
      included: true,
      languages: ["English", "Hindi", "Malayalam"],
      type: 'Shared',
    },
    departureDates: [
      "2026-04-10",
      "2026-04-17",
      "2026-04-24",
      "2026-05-01",
      "2026-05-08",
      "2026-05-15",
      "2026-05-22",
      "2026-05-29",
    ],
    availableSeats: 16,
    minGroupSize: 2,
    maxGroupSize: 25,
    rating: 4.9,
    reviewCount: 567,
    bookingCount: 2340,
    badge: "Best Seller",
    bestTimeToVisit: "October to March (pleasant weather)",
    idealFor: ["Families", "Couples", "Nature Lovers", "Culture Enthusiasts"],
    minAge: 3,
    cancellationPolicy: "Free cancellation up to 10 days before departure. 50% refund for 5-10 days. No refund within 5 days.",
    departureCity: "Kochi",
    destination: "Kerala",
  },
];


export interface Experience {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: number;
  per: string;
  image: string;
  category: string;
  time: string;
  available: boolean;
  gallery: string[];
  highlights: string[];
  included: string[];
  notIncluded: string[];
  ageRestriction: string;
  maxCapacity: number;
  minParticipants: number;
  terms: string[];
  availableTimeSlots: { time: string; spotsLeft: number }[];
  rating: number;
  reviewCount: number;
}

export const experiences: Experience[] = [
  {
    id: 1,
    name: "Sunrise Yoga on the Beach",
    description: "Start your day with a guided yoga session on the white sand beach as the sun rises over the Indian Ocean. Our certified instructor will guide you through a peaceful flow suitable for all levels, helping you connect with nature and find inner balance.",
    duration: "1 hour",
    price: 45,
    per: "person",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
      "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80",
      "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&q=80"
    ],
    category: "Wellness",
    time: "6:30 AM",
    available: true,
    highlights: [
      "Certified yoga instructor",
      "Beachfront location with ocean views",
      "Suitable for all skill levels",
      "Yoga mat and props provided",
      "Complimentary herbal tea after session"
    ],
    included: ["Yoga mat", "Props (blocks, straps)", "Herbal tea", "Towel"],
    notIncluded: ["Personal yoga wear", "Photography"],
    ageRestriction: "All ages welcome (children under 12 must be accompanied)",
    maxCapacity: 15,
    minParticipants: 3,
    terms: [
      "Please arrive 10 minutes before start time",
      "Wear comfortable clothing suitable for yoga",
      "Session may be cancelled due to weather conditions",
      "Full refund if cancelled 24 hours in advance"
    ],
    availableTimeSlots: [
      { time: "6:30 AM", spotsLeft: 8 },
      { time: "7:00 AM", spotsLeft: 12 }
    ],
    rating: 4.9,
    reviewCount: 127
  },
  {
    id: 2,
    name: "Private Sunset Cruise",
    description: "Sail on a traditional dhoni boat with cocktails and canapés while watching dolphins play at sunset. This exclusive experience offers privacy and romance as you cruise through crystal-clear waters with stunning views of the Maldivian sunset.",
    duration: "2 hours",
    price: 180,
    per: "couple",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      "https://images.unsplash.com/photo-1540206395-68808572332f?w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
    ],
    category: "Adventure",
    time: "5:00 PM",
    available: true,
    highlights: [
      "Private traditional dhoni boat",
      "Dolphin watching opportunities",
      "Complimentary cocktails and canapés",
      "Professional photographer available",
      "Romantic sunset views"
    ],
    included: ["Private boat", "Captain and crew", "Cocktails", "Canapés", "Life jackets", "Towels"],
    notIncluded: ["Photography service (available for $50)", "Additional drinks"],
    ageRestriction: "Adults only (18+)",
    maxCapacity: 4,
    minParticipants: 2,
    terms: [
      "Booking is for 2 people, additional guests $90 per person",
      "Weather dependent - alternative date offered if cancelled",
      "No refund for no-shows",
      "Cancellation 48 hours in advance for full refund"
    ],
    availableTimeSlots: [
      { time: "5:00 PM", spotsLeft: 2 },
      { time: "5:30 PM", spotsLeft: 4 }
    ],
    rating: 5.0,
    reviewCount: 89
  },
  {
    id: 3,
    name: "Underwater Dining Experience",
    description: "Dine 5 meters below sea level surrounded by coral reefs and marine life. 6-course tasting menu included. This once-in-a-lifetime experience combines world-class cuisine with breathtaking underwater views in our award-winning restaurant.",
    duration: "2.5 hours",
    price: 350,
    per: "person",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80"
    ],
    category: "Dining",
    time: "7:00 PM",
    available: true,
    highlights: [
      "5 meters below sea level",
      "360-degree underwater views",
      "6-course tasting menu by Michelin-trained chef",
      "Wine pairing available",
      "Intimate seating for 14 guests only"
    ],
    included: ["6-course tasting menu", "Welcome champagne", "Souvenir photo", "Underwater viewing"],
    notIncluded: ["Wine pairing ($120)", "Additional beverages", "Gratuity"],
    ageRestriction: "Children 8+ welcome (children's menu available)",
    maxCapacity: 14,
    minParticipants: 1,
    terms: [
      "Smart casual dress code required",
      "Dietary restrictions must be notified 48 hours in advance",
      "No refund for cancellations within 72 hours",
      "Experience duration approximately 2.5 hours"
    ],
    availableTimeSlots: [
      { time: "6:30 PM", spotsLeft: 4 },
      { time: "7:00 PM", spotsLeft: 2 },
      { time: "8:00 PM", spotsLeft: 6 }
    ],
    rating: 4.8,
    reviewCount: 203
  },
  {
    id: 4,
    name: "Guided Reef Snorkeling",
    description: "Explore the house reef with a marine biologist. Spot turtles, rays, and over 200 species of tropical fish. Learn about coral conservation while discovering the incredible biodiversity of the Maldivian underwater world.",
    duration: "1.5 hours",
    price: 65,
    per: "person",
    image: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80",
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800&q=80"
    ],
    category: "Adventure",
    time: "9:00 AM",
    available: true,
    highlights: [
      "Expert marine biologist guide",
      "House reef with 200+ fish species",
      "Turtle and ray sightings common",
      "All equipment provided",
      "Small group size (max 8)"
    ],
    included: ["Snorkel gear", "Life jacket", "Marine biologist guide", "Underwater photos", "Reef-safe sunscreen"],
    notIncluded: ["Wetsuit (available for rent $15)", "GoPro rental ($25)"],
    ageRestriction: "Ages 8+ (children must be confident swimmers)",
    maxCapacity: 8,
    minParticipants: 2,
    terms: [
      "Basic swimming ability required",
      "Not suitable for non-swimmers",
      "Weather dependent activity",
      "Free cancellation up to 12 hours before"
    ],
    availableTimeSlots: [
      { time: "9:00 AM", spotsLeft: 5 },
      { time: "10:30 AM", spotsLeft: 3 },
      { time: "2:00 PM", spotsLeft: 7 }
    ],
    rating: 4.9,
    reviewCount: 156
  },
  {
    id: 5,
    name: "Maldivian Cooking Class",
    description: "Learn to cook traditional Maldivian dishes with our head chef using fresh local ingredients. Discover the secrets of Maldivian cuisine and take home recipes to recreate these authentic flavors.",
    duration: "2 hours",
    price: 85,
    per: "person",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
      "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&q=80"
    ],
    category: "Dining",
    time: "10:00 AM",
    available: true,
    highlights: [
      "Learn from our head chef",
      "Hands-on cooking experience",
      "3 traditional Maldivian dishes",
      "Fresh local ingredients",
      "Recipe booklet to take home"
    ],
    included: ["All ingredients", "Chef instruction", "Apron", "Recipe booklet", "Lunch (your creations)", "Beverage"],
    notIncluded: ["Additional drinks", "Photography"],
    ageRestriction: "Ages 12+ (children 12-16 must be accompanied)",
    maxCapacity: 10,
    minParticipants: 4,
    terms: [
      "Please inform of any food allergies in advance",
      "Vegetarian options available",
      "Class conducted in English",
      "Cancellation 24 hours in advance for full refund"
    ],
    availableTimeSlots: [
      { time: "10:00 AM", spotsLeft: 6 },
      { time: "3:00 PM", spotsLeft: 8 }
    ],
    rating: 4.7,
    reviewCount: 94
  },
  {
    id: 6,
    name: "Full Day Island Hopping",
    description: "Visit 3 local islands, swim with whale sharks, enjoy a beach BBQ lunch, and explore Maldivian culture. This comprehensive tour gives you an authentic glimpse into local island life while experiencing the natural beauty of the Maldives.",
    duration: "Full day",
    price: 220,
    per: "person",
    image: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
    ],
    category: "Adventure",
    time: "8:00 AM",
    available: false,
    highlights: [
      "Visit 3 authentic local islands",
      "Whale shark swimming (seasonal)",
      "Beach BBQ lunch included",
      "Cultural village tour",
      "Snorkeling at 2 locations"
    ],
    included: ["Boat transfers", "BBQ lunch", "Snorkel gear", "Guide", "Soft drinks", "Island entrance fees"],
    notIncluded: ["Alcoholic beverages", "Personal expenses", "Tips"],
    ageRestriction: "All ages welcome (children under 5 free)",
    maxCapacity: 20,
    minParticipants: 6,
    terms: [
      "Tour runs 8:00 AM - 5:00 PM",
      "Whale shark sightings not guaranteed (seasonal)",
      "Modest dress required for island visits",
      "Weather dependent - alternative date offered if cancelled"
    ],
    availableTimeSlots: [
      { time: "8:00 AM", spotsLeft: 0 }
    ],
    rating: 4.8,
    reviewCount: 178
  },
];

export const nearbyPlaces = [
  { name: "Velana International Airport", distance: "25 min by speedboat", type: "Transport", icon: "plane" },
  { name: "Maafushi Island", distance: "15 min by boat", type: "Island", icon: "palmtree" },
  { name: "Banana Reef", distance: "10 min by boat", type: "Diving", icon: "fish" },
  { name: "Malé City", distance: "30 min by speedboat", type: "City", icon: "building" },
  { name: "Gulhi Island Beach", distance: "20 min by boat", type: "Beach", icon: "sun" },
  { name: "Kuda Giri Wreck", distance: "12 min by boat", type: "Diving", icon: "anchor" },
];

// Extended data structures for concept screens

export interface Booking {
  id: string;
  referenceNumber: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  hotelName: string;
  hotelImage: string;
  hotelLocation: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomType: string;
  roomImage: string;
  bedType: string;
  guests: { adults: number; children: number };
  guestInfo: {
    name: string;
    email: string;
    phone: string;
  };
  addOns: Array<{ name: string; price: number }>;
  pricing: {
    roomTotal: number;
    addOnsTotal: number;
    taxes: number;
    total: number;
  };
  cancellationPolicy: string;
  qrCode: string;
  bookedDate: string;
}

export const mockBookings: Booking[] = [
  {
    id: "BK-2026-001234",
    referenceNumber: "GHP-MAR-001234",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-03-15",
    checkOut: "2026-03-18",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 270,
      taxes: 116.70,
      total: 1283.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in. After that, 50% refund applies.",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-02-28",
  },
  {
    id: "BK-2026-001189",
    referenceNumber: "GHP-FEB-001189",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-02-10",
    checkOut: "2026-02-15",
    nights: 5,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Couples Spa Package", price: 200 },
      { name: "Sunset Dolphin Cruise", price: 170 },
    ],
    pricing: {
      roomTotal: 5995,
      addOnsTotal: 370,
      taxes: 636.50,
      total: 7001.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-01-25",
  },
  {
    id: "BK-2026-000987",
    referenceNumber: "GHP-JAN-000987",
    status: "cancelled",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-01-20",
    checkOut: "2026-01-23",
    nights: 3,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 1 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [],
    pricing: {
      roomTotal: 1497,
      addOnsTotal: 0,
      taxes: 149.70,
      total: 1646.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-01-05",
  },
  {
    id: "BK-2026-001456",
    referenceNumber: "GHP-APR-001456",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-04-10",
    checkOut: "2026-04-17",
    nights: 7,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 2, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 5243,
      addOnsTotal: 380,
      taxes: 562.30,
      total: 6185.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-01",
  },
  {
    id: "BK-2026-001567",
    referenceNumber: "GHP-MAY-001567",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-05-20",
    checkOut: "2026-05-25",
    nights: 5,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Private Photography Session", price: 250 },
    ],
    pricing: {
      roomTotal: 2495,
      addOnsTotal: 400,
      taxes: 289.50,
      total: 3184.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-05",
  },
  {
    id: "BK-2025-009876",
    referenceNumber: "GHP-DEC-009876",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-12-20",
    checkOut: "2025-12-27",
    nights: 7,
    roomType: "Presidential Suite",
    roomImage: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    bedType: "2 King Beds",
    guests: { adults: 4, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Airport Speedboat Transfer", price: 120 },
      { name: "Private Photography Session", price: 250 },
      { name: "Sunset Dolphin Cruise", price: 340 },
    ],
    pricing: {
      roomTotal: 17493,
      addOnsTotal: 710,
      taxes: 1820.30,
      total: 20023.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-11-15",
  },
  {
    id: "BK-2026-001678",
    referenceNumber: "GHP-JUN-001678",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-06-05",
    checkOut: "2026-06-08",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Couples Spa Package", price: 200 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 200,
      taxes: 109.70,
      total: 1206.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-10",
  },
  {
    id: "BK-2025-009234",
    referenceNumber: "GHP-NOV-009234",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-11-10",
    checkOut: "2025-11-14",
    nights: 4,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 2, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
    ],
    pricing: {
      roomTotal: 2996,
      addOnsTotal: 260,
      taxes: 325.60,
      total: 3581.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-10-20",
  },
  {
    id: "BK-2026-001789",
    referenceNumber: "GHP-JUL-001789",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-07-12",
    checkOut: "2026-07-19",
    nights: 7,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
      { name: "Sunset Dolphin Cruise", price: 170 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 8393,
      addOnsTotal: 640,
      taxes: 903.30,
      total: 9936.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-12",
  },
  {
    id: "BK-2025-008765",
    referenceNumber: "GHP-OCT-008765",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-10-05",
    checkOut: "2025-10-09",
    nights: 4,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 3, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [],
    pricing: {
      roomTotal: 1996,
      addOnsTotal: 0,
      taxes: 199.60,
      total: 2195.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-09-15",
  },
  {
    id: "BK-2026-001890",
    referenceNumber: "GHP-AUG-001890",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-08-15",
    checkOut: "2026-08-20",
    nights: 5,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 3, children: 1 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 3745,
      addOnsTotal: 380,
      taxes: 412.50,
      total: 4537.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-15",
  },
  {
    id: "BK-2025-008456",
    referenceNumber: "GHP-SEP-008456",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-09-08",
    checkOut: "2025-09-11",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Sunset Dolphin Cruise", price: 170 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 170,
      taxes: 106.70,
      total: 1173.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-08-20",
  },
  {
    id: "BK-2026-001991",
    referenceNumber: "GHP-SEP-001991",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-09-22",
    checkOut: "2026-09-26",
    nights: 4,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
    ],
    pricing: {
      roomTotal: 1996,
      addOnsTotal: 350,
      taxes: 234.60,
      total: 2580.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-18",
  },
  {
    id: "BK-2025-008123",
    referenceNumber: "GHP-AUG-008123",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-08-14",
    checkOut: "2025-08-18",
    nights: 4,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 1196,
      addOnsTotal: 120,
      taxes: 131.60,
      total: 1447.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-07-25",
  },
  {
    id: "BK-2026-002092",
    referenceNumber: "GHP-OCT-002092",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-10-10",
    checkOut: "2026-10-15",
    nights: 5,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
      { name: "Private Photography Session", price: 250 },
    ],
    pricing: {
      roomTotal: 5995,
      addOnsTotal: 600,
      taxes: 659.50,
      total: 7254.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-20",
  },
  {
    id: "BK-2026-001234",
    referenceNumber: "GHP-MAR-001234",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-03-15",
    checkOut: "2026-03-18",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 270,
      taxes: 116.70,
      total: 1283.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in. After that, 50% refund applies.",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-02-28",
  },
  {
    id: "BK-2026-001189",
    referenceNumber: "GHP-FEB-001189",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-02-10",
    checkOut: "2026-02-15",
    nights: 5,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Couples Spa Package", price: 200 },
      { name: "Sunset Dolphin Cruise", price: 170 },
    ],
    pricing: {
      roomTotal: 5995,
      addOnsTotal: 370,
      taxes: 636.50,
      total: 7001.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-01-25",
  },
  {
    id: "BK-2026-000987",
    referenceNumber: "GHP-JAN-000987",
    status: "cancelled",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-01-20",
    checkOut: "2026-01-23",
    nights: 3,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 1 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [],
    pricing: {
      roomTotal: 1497,
      addOnsTotal: 0,
      taxes: 149.70,
      total: 1646.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-01-05",
  },
  {
    id: "BK-2026-001456",
    referenceNumber: "GHP-APR-001456",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-04-10",
    checkOut: "2026-04-17",
    nights: 7,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 2, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 5243,
      addOnsTotal: 380,
      taxes: 562.30,
      total: 6185.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-01",
  },
  {
    id: "BK-2026-001567",
    referenceNumber: "GHP-MAY-001567",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-05-20",
    checkOut: "2026-05-25",
    nights: 5,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Private Photography Session", price: 250 },
    ],
    pricing: {
      roomTotal: 2495,
      addOnsTotal: 400,
      taxes: 289.50,
      total: 3184.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-05",
  },
  {
    id: "BK-2025-009876",
    referenceNumber: "GHP-DEC-009876",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-12-20",
    checkOut: "2025-12-27",
    nights: 7,
    roomType: "Presidential Suite",
    roomImage: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    bedType: "2 King Beds",
    guests: { adults: 4, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Airport Speedboat Transfer", price: 120 },
      { name: "Private Photography Session", price: 250 },
      { name: "Sunset Dolphin Cruise", price: 340 },
    ],
    pricing: {
      roomTotal: 17493,
      addOnsTotal: 710,
      taxes: 1820.30,
      total: 20023.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-11-15",
  },
  {
    id: "BK-2026-001678",
    referenceNumber: "GHP-JUN-001678",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-06-05",
    checkOut: "2026-06-08",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Couples Spa Package", price: 200 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 200,
      taxes: 109.70,
      total: 1206.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-10",
  },
  {
    id: "BK-2025-009234",
    referenceNumber: "GHP-NOV-009234",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-11-10",
    checkOut: "2025-11-14",
    nights: 4,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 2, children: 2 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
    ],
    pricing: {
      roomTotal: 2996,
      addOnsTotal: 260,
      taxes: 325.60,
      total: 3581.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-10-20",
  },
  {
    id: "BK-2026-001789",
    referenceNumber: "GHP-JUL-001789",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-07-12",
    checkOut: "2026-07-19",
    nights: 7,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
      { name: "Sunset Dolphin Cruise", price: 170 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 8393,
      addOnsTotal: 640,
      taxes: 903.30,
      total: 9936.30,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-12",
  },
  {
    id: "BK-2025-008765",
    referenceNumber: "GHP-OCT-008765",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-10-05",
    checkOut: "2025-10-09",
    nights: 4,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 3, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [],
    pricing: {
      roomTotal: 1996,
      addOnsTotal: 0,
      taxes: 199.60,
      total: 2195.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-09-15",
  },
  {
    id: "BK-2026-001890",
    referenceNumber: "GHP-AUG-001890",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-08-15",
    checkOut: "2026-08-20",
    nights: 5,
    roomType: "Garden Villa",
    roomImage: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    bedType: "King Bed + Twin Beds",
    guests: { adults: 3, children: 1 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Snorkeling Adventure", price: 260 },
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 3745,
      addOnsTotal: 380,
      taxes: 412.50,
      total: 4537.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-15",
  },
  {
    id: "BK-2025-008456",
    referenceNumber: "GHP-SEP-008456",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-09-08",
    checkOut: "2025-09-11",
    nights: 3,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Sunset Dolphin Cruise", price: 170 },
    ],
    pricing: {
      roomTotal: 897,
      addOnsTotal: 170,
      taxes: 106.70,
      total: 1173.70,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-08-20",
  },
  {
    id: "BK-2026-001991",
    referenceNumber: "GHP-SEP-001991",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-09-22",
    checkOut: "2026-09-26",
    nights: 4,
    roomType: "Premium Suite",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "King Bed + Sofa Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
    ],
    pricing: {
      roomTotal: 1996,
      addOnsTotal: 350,
      taxes: 234.60,
      total: 2580.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-18",
  },
  {
    id: "BK-2025-008123",
    referenceNumber: "GHP-AUG-008123",
    status: "completed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2025-08-14",
    checkOut: "2025-08-18",
    nights: 4,
    roomType: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Airport Speedboat Transfer", price: 120 },
    ],
    pricing: {
      roomTotal: 1196,
      addOnsTotal: 120,
      taxes: 131.60,
      total: 1447.60,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2025-07-25",
  },
  {
    id: "BK-2026-002092",
    referenceNumber: "GHP-OCT-002092",
    status: "confirmed",
    hotelName: "Grand Hotel Paradise",
    hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    hotelLocation: "Maldives, South Malé Atoll",
    checkIn: "2026-10-10",
    checkOut: "2026-10-15",
    nights: 5,
    roomType: "Overwater Bungalow",
    roomImage: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    bedType: "King Bed",
    guests: { adults: 2, children: 0 },
    guestInfo: {
      name: "John Anderson",
      email: "john.anderson@email.com",
      phone: "+1 555-0123",
    },
    addOns: [
      { name: "Romantic Dinner on the Beach", price: 150 },
      { name: "Couples Spa Package", price: 200 },
      { name: "Private Photography Session", price: 250 },
    ],
    pricing: {
      roomTotal: 5995,
      addOnsTotal: 600,
      taxes: 659.50,
      total: 7254.50,
    },
    cancellationPolicy: "Free cancellation up to 48 hours before check-in",
    qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23000' width='100' height='100'/%3E%3Crect fill='%23fff' x='10' y='10' width='80' height='80'/%3E%3C/svg%3E",
    bookedDate: "2026-03-20",
  },
];

export interface GuestPreferences {
  roomType: string[];
  floorPreference: string;
  bedPreference: string;
  viewPreference: string[];
  dietaryRestrictions: string[];
  mealPlanPreference: string;
  accessibilityNeeds: string[];
  amenityPreferences: string[];
  languagePreference: string;
  currencyPreference: string;
  timezonePreference: string;
  specialRequests: string;
}

export const mockGuestPreferences: GuestPreferences = {
  roomType: ["Ocean View", "Suite"],
  floorPreference: "High Floor",
  bedPreference: "King Bed",
  viewPreference: ["Ocean View", "Pool View"],
  dietaryRestrictions: ["Vegetarian", "Gluten-Free"],
  mealPlanPreference: "Half Board",
  accessibilityNeeds: [],
  amenityPreferences: ["High-Speed WiFi", "Spa Access", "Late Checkout"],
  languagePreference: "English",
  currencyPreference: "USD",
  timezonePreference: "UTC-5 (EST)",
  specialRequests: "Late checkout when available, quiet room away from elevator",
};

export const mockConfidenceScores = {
  roomType: 85,
  floor: 70,
  bed: 90,
  view: 60,
};

export interface PromoCode {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  validFrom: string;
  validTo: string;
  terms: string[];
  status: 'active' | 'expired' | 'upcoming';
}

export const mockPromoCodes: PromoCode[] = [
  {
    id: "promo-1",
    code: "SUMMER20",
    title: "Summer Escape",
    description: "Save 20% on all bookings for stays between June and August",
    discount: 20,
    discountType: "percentage",
    validFrom: "2026-03-01",
    validTo: "2026-06-30",
    terms: [
      "Valid for stays June 1 - August 31, 2026",
      "Minimum 3-night stay required",
      "Cannot be combined with other offers",
      "Blackout dates may apply",
    ],
    status: "active",
  },
  {
    id: "promo-2",
    code: "WELCOME50",
    title: "First Time Guest",
    description: "Get $50 off your first booking with us",
    discount: 50,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for first-time guests only",
      "Minimum booking value $300",
      "One use per customer",
      "Valid for all room types",
    ],
    status: "active",
  },
  {
    id: "promo-3",
    code: "ROMANCE",
    title: "Romance Package",
    description: "Free couples spa treatment with any suite booking",
    discount: 200,
    discountType: "fixed",
    validFrom: "2026-02-01",
    validTo: "2026-03-31",
    terms: [
      "Valid for Premium Suite and above",
      "Minimum 2-night stay",
      "Spa treatment valued at $200",
      "Subject to availability",
    ],
    status: "active",
  },
  {
    id: "promo-4",
    code: "EARLYBIRD15",
    title: "Early Bird Special",
    description: "Book 60 days in advance and save 15%",
    discount: 15,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Must book at least 60 days before check-in",
      "Valid for all room types",
      "Non-refundable rate",
      "Cannot be combined with other offers",
    ],
    status: "active",
  },
  {
    id: "promo-5",
    code: "LASTMINUTE",
    title: "Last Minute Deal",
    description: "Save 25% on bookings made within 7 days of arrival",
    discount: 25,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Must book within 7 days of check-in",
      "Subject to availability",
      "Valid for Deluxe and Premium rooms only",
      "Minimum 2-night stay",
    ],
    status: "active",
  },
  {
    id: "promo-6",
    code: "FALL30",
    title: "Fall Getaway",
    description: "30% off all bookings for September and October stays",
    discount: 30,
    discountType: "percentage",
    validFrom: "2026-09-01",
    validTo: "2026-10-31",
    terms: [
      "Valid for stays September 1 - October 31, 2026",
      "Minimum 4-night stay required",
      "All room types included",
      "Book by August 31, 2026",
    ],
    status: "upcoming",
  },
  {
    id: "promo-7",
    code: "WINTER25",
    title: "Winter Escape",
    description: "25% off for December and January bookings",
    discount: 25,
    discountType: "percentage",
    validFrom: "2025-12-01",
    validTo: "2026-01-31",
    terms: [
      "Valid for stays December 1 - January 31",
      "Excludes holiday period Dec 20 - Jan 5",
      "Minimum 3-night stay",
    ],
    status: "expired",
  },
  {
    id: "promo-8",
    code: "HONEYMOON",
    title: "Honeymoon Special",
    description: "Complimentary romantic dinner and spa treatment for newlyweds",
    discount: 350,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for honeymoon bookings only",
      "Marriage certificate required",
      "Minimum 4-night stay",
      "Includes romantic dinner and couples spa",
    ],
    status: "active",
  },
  {
    id: "promo-9",
    code: "FAMILY20",
    title: "Family Vacation",
    description: "20% off Garden Villa bookings for families",
    discount: 20,
    discountType: "percentage",
    validFrom: "2026-03-01",
    validTo: "2026-08-31",
    terms: [
      "Valid for Garden Villa only",
      "Minimum 2 children required",
      "Minimum 5-night stay",
      "Kids activities included",
    ],
    status: "active",
  },
  {
    id: "promo-10",
    code: "LONGSTAY",
    title: "Extended Stay Discount",
    description: "Stay 7 nights, pay for 6",
    discount: 14,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Minimum 7-night stay required",
      "Valid for all room types",
      "One free night per week",
      "Cannot be combined with other offers",
    ],
    status: "active",
  },
  {
    id: "promo-11",
    code: "BIRTHDAY50",
    title: "Birthday Celebration",
    description: "$50 off for birthday bookings",
    discount: 50,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for bookings during birthday month",
      "ID verification required",
      "Complimentary birthday cake included",
      "Valid for all room types",
    ],
    status: "active",
  },
  {
    id: "promo-12",
    code: "ANNIVERSARY",
    title: "Anniversary Package",
    description: "Free room upgrade for anniversary celebrations",
    discount: 200,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for anniversary bookings",
      "Subject to availability",
      "Minimum 3-night stay",
      "Includes champagne and flowers",
    ],
    status: "active",
  },
  {
    id: "promo-13",
    code: "REPEAT15",
    title: "Returning Guest",
    description: "15% off for guests who have stayed with us before",
    discount: 15,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for returning guests only",
      "Previous booking verification required",
      "Valid for all room types",
      "Cannot be combined with other offers",
    ],
    status: "active",
  },
  {
    id: "promo-14",
    code: "MIDWEEK20",
    title: "Midweek Escape",
    description: "20% off Sunday-Thursday stays",
    discount: 20,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for check-ins Sunday-Thursday only",
      "Minimum 2-night stay",
      "Excludes public holidays",
      "Valid for all room types",
    ],
    status: "active",
  },
  {
    id: "promo-15",
    code: "SPRING25",
    title: "Spring Getaway",
    description: "25% off for April and May bookings",
    discount: 25,
    discountType: "percentage",
    validFrom: "2026-04-01",
    validTo: "2026-05-31",
    terms: [
      "Valid for stays April 1 - May 31, 2026",
      "Minimum 3-night stay",
      "All room types included",
      "Book by March 31, 2026",
    ],
    status: "upcoming",
  },
  {
    id: "promo-16",
    code: "WELLNESS",
    title: "Wellness Retreat",
    description: "Free spa credit with Premium Suite bookings",
    discount: 150,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Valid for Premium Suite and above",
      "Minimum 4-night stay",
      "$150 spa credit included",
      "Yoga classes included",
    ],
    status: "active",
  },
  {
    id: "promo-17",
    code: "ADVENTURE",
    title: "Adventure Package",
    description: "Free water sports activities with any booking",
    discount: 180,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Includes snorkeling and kayaking",
      "Minimum 3-night stay",
      "Equipment provided",
      "Subject to weather conditions",
    ],
    status: "active",
  },
  {
    id: "promo-18",
    code: "SOCIAL10",
    title: "Social Media Special",
    description: "10% off when you follow us on social media",
    discount: 10,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Must follow on Instagram or Facebook",
      "Screenshot verification required",
      "Valid for all room types",
      "One use per customer",
    ],
    status: "active",
  },
  {
    id: "promo-19",
    code: "REFERRAL",
    title: "Refer a Friend",
    description: "$100 off when you refer a friend who books",
    discount: 100,
    discountType: "fixed",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Friend must complete their booking first",
      "Both parties receive discount",
      "No limit on referrals",
      "Valid for all room types",
    ],
    status: "active",
  },
  {
    id: "promo-20",
    code: "NEWSLETTER",
    title: "Newsletter Subscriber",
    description: "Exclusive 12% off for email subscribers",
    discount: 12,
    discountType: "percentage",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    terms: [
      "Must be subscribed to newsletter",
      "Valid for all room types",
      "Minimum 2-night stay",
      "Cannot be combined with other offers",
    ],
    status: "active",
  },
  {
    id: "promo-21",
    code: "BLACKFRIDAY",
    title: "Black Friday Sale",
    description: "40% off all bookings for Black Friday weekend",
    discount: 40,
    discountType: "percentage",
    validFrom: "2026-11-27",
    validTo: "2026-11-30",
    terms: [
      "Valid for bookings made Nov 27-30 only",
      "Travel dates: Jan-Dec 2027",
      "Limited availability",
      "All room types included",
    ],
    status: "upcoming",
  },
  {
    id: "promo-22",
    code: "NEWYEAR",
    title: "New Year Special",
    description: "Celebrate New Year with 30% off",
    discount: 30,
    discountType: "percentage",
    validFrom: "2026-12-28",
    validTo: "2027-01-05",
    terms: [
      "Valid for stays Dec 28 - Jan 5",
      "Includes New Year's Eve gala dinner",
      "Minimum 3-night stay",
      "Limited availability",
    ],
    status: "upcoming",
  },
];

export interface FAQ {
  id: string;
  category: 'booking' | 'payment' | 'cancellation' | 'checkin';
  question: string;
  answer: string;
  popular: boolean;
}

export const mockFAQs: FAQ[] = [
  {
    id: "faq-1",
    category: "booking",
    question: "How do I make a reservation?",
    answer: "You can make a reservation directly through our website by selecting your dates, choosing a room, and completing the booking form. You'll receive instant confirmation via email.",
    popular: true,
  },
  {
    id: "faq-2",
    category: "booking",
    question: "Can I modify my booking after confirmation?",
    answer: "Yes, you can modify your booking up to 48 hours before check-in. Log into your account, go to 'My Bookings', and click 'Modify' on the booking you wish to change. Some rate plans may have restrictions.",
    popular: true,
  },
  {
    id: "faq-3",
    category: "booking",
    question: "What is your minimum stay requirement?",
    answer: "Our minimum stay is typically 2 nights. During peak season (December-March), a 3-night minimum may apply. Special packages may have different requirements.",
    popular: false,
  },
  {
    id: "faq-4",
    category: "booking",
    question: "Do you offer group bookings?",
    answer: "Yes! For groups of 5 rooms or more, please use our Group Booking Request form or contact our reservations team directly for customized quotes and special group rates.",
    popular: false,
  },
  {
    id: "faq-5",
    category: "payment",
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and bank transfers. Payment is processed securely through our encrypted payment gateway.",
    popular: true,
  },
  {
    id: "faq-6",
    category: "payment",
    question: "When will I be charged?",
    answer: "For most bookings, your card will be charged immediately upon confirmation. Some flexible rate plans may charge at check-in. The payment terms are clearly displayed before you complete your booking.",
    popular: true,
  },
  {
    id: "faq-7",
    category: "payment",
    question: "Do you charge a deposit?",
    answer: "Most bookings require full payment at the time of booking. For longer stays (7+ nights) or group bookings, we may accept a 50% deposit with the balance due 30 days before arrival.",
    popular: false,
  },
  {
    id: "faq-8",
    category: "payment",
    question: "Can I pay in a different currency?",
    answer: "Our prices are displayed in USD, but we accept payment in multiple currencies. Your bank will handle the conversion at their current exchange rate.",
    popular: false,
  },
  {
    id: "faq-9",
    category: "cancellation",
    question: "What is your cancellation policy?",
    answer: "Free cancellation is available up to 48 hours before check-in for most bookings. Cancellations made within 48 hours will receive a 50% refund. Non-refundable rates cannot be cancelled. Refunds are processed within 5-7 business days.",
    popular: true,
  },
  {
    id: "faq-10",
    category: "cancellation",
    question: "How do I cancel my booking?",
    answer: "Log into your account, go to 'My Bookings', select the booking you wish to cancel, and click 'Cancel Booking'. You'll need to confirm the cancellation and select a reason. You'll receive a cancellation confirmation email immediately.",
    popular: true,
  },
  {
    id: "faq-11",
    category: "cancellation",
    question: "Can I get a refund if I cancel?",
    answer: "Refund eligibility depends on your rate plan and when you cancel. Standard rates offer free cancellation up to 48 hours before check-in. After that, a 50% refund applies. Non-refundable rates cannot be refunded under any circumstances.",
    popular: false,
  },
  {
    id: "faq-12",
    category: "cancellation",
    question: "What if I need to cancel due to an emergency?",
    answer: "We understand that emergencies happen. Please contact our reservations team directly to discuss your situation. While we cannot guarantee exceptions to our cancellation policy, we will do our best to assist you.",
    popular: false,
  },
  {
    id: "faq-13",
    category: "checkin",
    question: "What time is check-in and check-out?",
    answer: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out are subject to availability and may incur additional charges. Please contact us in advance if you need special arrangements.",
    popular: true,
  },
  {
    id: "faq-14",
    category: "checkin",
    question: "What do I need to bring for check-in?",
    answer: "Please bring a valid government-issued photo ID (passport for international guests) and the credit card used for booking. You'll also need your booking confirmation number, which you can access from your email or account.",
    popular: true,
  },
  {
    id: "faq-15",
    category: "checkin",
    question: "Do you offer airport transfers?",
    answer: "Yes! We offer private speedboat transfers from Velana International Airport. The journey takes approximately 25 minutes. You can add this service during booking or contact us to arrange it separately.",
    popular: false,
  },
  {
    id: "faq-16",
    category: "checkin",
    question: "Can I check in online?",
    answer: "Yes, online check-in is available 24 hours before your arrival. You'll receive a QR code that you can use for express check-in at the resort. Simply show your QR code at the reception desk.",
    popular: false,
  },
  {
    id: "faq-17",
    category: "booking",
    question: "Can I book multiple rooms at once?",
    answer: "Yes, you can book multiple rooms in a single reservation. Simply increase the number of rooms in the booking widget. For 5 or more rooms, we recommend using our Group Booking Request form for better rates.",
    popular: false,
  },
  {
    id: "faq-18",
    category: "booking",
    question: "Do you offer special rates for extended stays?",
    answer: "Yes! We offer discounts for stays of 7 nights or more. Use promo code LONGSTAY to get one night free when you book 7 nights. Contact us directly for stays longer than 14 nights for custom rates.",
    popular: false,
  },
  {
    id: "faq-19",
    category: "booking",
    question: "Can I request a specific room number?",
    answer: "While we cannot guarantee specific room numbers, you can add your preference in the special requests section during booking. We'll do our best to accommodate your request based on availability.",
    popular: false,
  },
  {
    id: "faq-20",
    category: "booking",
    question: "What is included in the room rate?",
    answer: "All room rates include WiFi, daily housekeeping, access to the fitness center and pool, and 24/7 concierge service. Meals are not included unless you select a meal plan during booking.",
    popular: false,
  },
  {
    id: "faq-21",
    category: "payment",
    question: "Is my payment information secure?",
    answer: "Absolutely. We use industry-standard SSL encryption and PCI-compliant payment processing. Your credit card information is never stored on our servers and is processed securely through our payment gateway.",
    popular: false,
  },
  {
    id: "faq-22",
    category: "payment",
    question: "Can I split payment between multiple cards?",
    answer: "Currently, we only accept payment from a single card per booking. If you need to split payment, please contact our reservations team who may be able to assist with alternative arrangements.",
    popular: false,
  },
  {
    id: "faq-23",
    category: "payment",
    question: "Do you accept gift vouchers?",
    answer: "Yes! We accept our own gift vouchers as payment. Simply enter your voucher code during checkout. Gift vouchers can be purchased on our website and make perfect gifts.",
    popular: false,
  },
  {
    id: "faq-24",
    category: "payment",
    question: "Are there any hidden fees?",
    answer: "No hidden fees! The total price shown at checkout includes all taxes and fees. Optional add-ons like airport transfers or spa treatments are clearly itemized and can be added or removed before payment.",
    popular: true,
  },
  {
    id: "faq-25",
    category: "payment",
    question: "Can I pay on arrival instead of at booking?",
    answer: "Most rate plans require payment at the time of booking. However, some flexible rates allow payment at check-in. The payment terms are clearly displayed before you complete your booking.",
    popular: false,
  },
  {
    id: "faq-26",
    category: "cancellation",
    question: "What happens if I cancel within 48 hours of check-in?",
    answer: "Cancellations made within 48 hours of check-in will receive a 50% refund of the total booking amount. The refund will be processed to your original payment method within 5-7 business days.",
    popular: false,
  },
  {
    id: "faq-27",
    category: "cancellation",
    question: "Can I modify my booking instead of cancelling?",
    answer: "Yes! You can modify your dates, room type, or guest count up to 48 hours before check-in at no charge. Log into your account and click 'Modify' on your booking. Price differences may apply.",
    popular: true,
  },
  {
    id: "faq-28",
    category: "cancellation",
    question: "What if I booked a non-refundable rate?",
    answer: "Non-refundable rates cannot be cancelled or modified for any reason. These rates are typically 20-30% cheaper than flexible rates. Please ensure your travel plans are confirmed before booking non-refundable rates.",
    popular: false,
  },
  {
    id: "faq-29",
    category: "cancellation",
    question: "How long does it take to receive my refund?",
    answer: "Refunds are processed within 5-7 business days from the cancellation date. The time it takes for the refund to appear in your account depends on your bank or credit card company, typically 3-5 additional business days.",
    popular: false,
  },
  {
    id: "faq-30",
    category: "cancellation",
    question: "Can I cancel just one room from a multi-room booking?",
    answer: "Yes, you can cancel individual rooms from a multi-room booking. The cancellation policy applies to each room separately. Contact our reservations team for assistance with partial cancellations.",
    popular: false,
  },
  {
    id: "faq-31",
    category: "checkin",
    question: "Is early check-in available?",
    answer: "Early check-in is subject to availability and may incur an additional charge. We recommend contacting us at least 24 hours before arrival to request early check-in. We'll do our best to accommodate you.",
    popular: false,
  },
  {
    id: "faq-32",
    category: "checkin",
    question: "Can I store my luggage before check-in or after check-out?",
    answer: "Yes, complimentary luggage storage is available for all guests. You can drop off your bags before check-in or store them after check-out while you enjoy the resort facilities.",
    popular: false,
  },
  {
    id: "faq-33",
    category: "checkin",
    question: "Do you require a security deposit?",
    answer: "Yes, we require a refundable security deposit of $200 per room at check-in. This can be paid by credit card authorization or cash. The deposit is refunded at check-out if there are no incidental charges.",
    popular: false,
  },
  {
    id: "faq-34",
    category: "checkin",
    question: "What if my flight is delayed?",
    answer: "Please contact us as soon as possible if your flight is delayed. Your reservation will be held, and we can adjust your airport transfer time if you've booked one. Late check-in is available 24/7.",
    popular: false,
  },
  {
    id: "faq-35",
    category: "checkin",
    question: "Can someone else check in on my behalf?",
    answer: "Yes, but you must notify us in advance and provide authorization. The person checking in must present valid ID and your booking confirmation. They must be listed as a guest on the reservation.",
    popular: false,
  },
  {
    id: "faq-36",
    category: "booking",
    question: "Are children allowed at the resort?",
    answer: "Yes, children of all ages are welcome! Kids under 6 stay free when sharing a room with adults. We offer kids' activities, a children's pool, and babysitting services. Some room types are more suitable for families.",
    popular: false,
  },
  {
    id: "faq-37",
    category: "booking",
    question: "Do you have accessible rooms?",
    answer: "Yes, we have wheelchair-accessible rooms with roll-in showers, grab bars, and wider doorways. Please contact us directly when booking to ensure we can accommodate your specific accessibility needs.",
    popular: false,
  },
  {
    id: "faq-38",
    category: "booking",
    question: "Can I add extra guests to my room?",
    answer: "Additional guests can be added based on the room's maximum occupancy. Extra person charges apply and vary by room type. Children under 6 are free. Please update your booking or contact us to add guests.",
    popular: false,
  },
  {
    id: "faq-39",
    category: "booking",
    question: "What meal plans do you offer?",
    answer: "We offer Room Only (no meals), Breakfast Only, Half Board (breakfast + dinner), and Full Board (all meals). Meal plans can be added during booking or upgraded after arrival based on availability.",
    popular: false,
  },
  {
    id: "faq-40",
    category: "booking",
    question: "Do you offer all-inclusive packages?",
    answer: "Yes! Our Overwater Bungalow and Presidential Suite include all-inclusive options with meals, drinks, and select activities. We also offer all-inclusive packages that can be added to other room types.",
    popular: false,
  },
  {
    id: "faq-41",
    category: "payment",
    question: "What is your price match guarantee?",
    answer: "If you find a lower rate for the same room, dates, and conditions on another website within 24 hours of booking, we'll match it and give you an additional 10% off. Contact us with proof of the lower rate.",
    popular: false,
  },
  {
    id: "faq-42",
    category: "payment",
    question: "Do you charge resort fees?",
    answer: "No, we do not charge resort fees. All amenities including WiFi, pool access, fitness center, and beach facilities are included in your room rate. Only optional services like spa treatments incur additional charges.",
    popular: true,
  },
  {
    id: "faq-43",
    category: "payment",
    question: "Can I get an invoice for my company?",
    answer: "Yes, we can provide detailed invoices for corporate bookings. Please provide your company details during booking or contact us after your stay. Invoices can be emailed in PDF format.",
    popular: false,
  },
  {
    id: "faq-44",
    category: "payment",
    question: "Do you offer payment plans?",
    answer: "For bookings made more than 60 days in advance, we can arrange a payment plan with a 50% deposit and the balance due 30 days before arrival. Contact our reservations team to set this up.",
    popular: false,
  },
  {
    id: "faq-45",
    category: "cancellation",
    question: "What if I need to shorten my stay?",
    answer: "If you need to check out early, please notify us at least 24 hours in advance. Depending on your rate plan, you may be eligible for a partial refund for unused nights. Non-refundable rates cannot be refunded.",
    popular: false,
  },
  {
    id: "faq-46",
    category: "cancellation",
    question: "Can I transfer my booking to someone else?",
    answer: "Yes, bookings can be transferred to another person up to 48 hours before check-in at no charge. Contact us with the new guest's details. The new guest must meet all booking requirements.",
    popular: false,
  },
  {
    id: "faq-47",
    category: "cancellation",
    question: "What is your no-show policy?",
    answer: "If you don't arrive and don't cancel your booking, you'll be charged the full amount for the first night. The remaining nights will be cancelled. Please contact us if you're running late or need to cancel.",
    popular: false,
  },
  {
    id: "faq-48",
    category: "checkin",
    question: "What amenities are in the rooms?",
    answer: "All rooms include air conditioning, flat-screen TV, mini bar, coffee maker, safe, bathrobes, slippers, premium toiletries, and a private balcony or terrace. Specific amenities vary by room type.",
    popular: false,
  },
  {
    id: "faq-49",
    category: "checkin",
    question: "Is WiFi free?",
    answer: "Yes, high-speed WiFi is complimentary throughout the resort including all rooms, public areas, and beach. There are no data limits or additional charges.",
    popular: true,
  },
  {
    id: "faq-50",
    category: "checkin",
    question: "Do you have a spa?",
    answer: "Yes, our world-class spa offers massages, facials, body treatments, and wellness therapies. Spa services can be booked in advance or during your stay. Couples packages are available.",
    popular: false,
  },
  {
    id: "faq-51",
    category: "checkin",
    question: "What restaurants do you have?",
    answer: "We have three restaurants: a fine dining restaurant, a beachfront grill, and an underwater restaurant. We also offer in-room dining 24/7 and can arrange private beach dinners.",
    popular: false,
  },
  {
    id: "faq-52",
    category: "checkin",
    question: "Are there activities for kids?",
    answer: "Yes! We offer a kids' club with supervised activities, children's pool, beach games, and family-friendly excursions. Babysitting services are available upon request for an additional fee.",
    popular: false,
  },
];

export interface GiftVoucher {
  id: string;
  amount: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message: string;
  deliveryMethod: 'email' | 'physical';
  validUntil: string;
  code: string;
}

export const mockGiftVoucherTemplate: Omit<GiftVoucher, 'id' | 'amount' | 'recipientName' | 'recipientEmail' | 'senderName' | 'message' | 'deliveryMethod'> = {
  validUntil: "2027-12-31",
  code: "GV-2026-XXXXX",
};

export interface GroupBookingRequest {
  id: string;
  groupSize: number;
  checkIn: string;
  checkOut: string;
  roomsNeeded: number;
  eventType: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  specialRequests: string;
  status: 'pending' | 'quoted' | 'confirmed';
}

export const mockEventTypes = [
  "Wedding",
  "Corporate Conference",
  "Team Building Retreat",
  "Family Reunion",
  "Anniversary Celebration",
  "Birthday Party",
  "Yoga Retreat",
  "Wellness Retreat",
  "Educational Seminar",
  "Other",
];

export const mockGiftVouchers: GiftVoucher[] = [
  {
    id: "GV-2026-00001",
    amount: 500,
    recipientName: "Sarah Johnson",
    recipientEmail: "sarah.johnson@email.com",
    senderName: "Michael Johnson",
    message: "Happy Anniversary! Enjoy a relaxing getaway at Grand Hotel Paradise.",
    deliveryMethod: "email",
    validUntil: "2027-12-31",
    code: "GV-2026-00001",
  },
  {
    id: "GV-2026-00002",
    amount: 1000,
    recipientName: "Emily Chen",
    recipientEmail: "emily.chen@email.com",
    senderName: "David Chen",
    message: "Congratulations on your graduation! You deserve this special treat.",
    deliveryMethod: "physical",
    validUntil: "2027-12-31",
    code: "GV-2026-00002",
  },
  {
    id: "GV-2026-00003",
    amount: 250,
    recipientName: "James Wilson",
    recipientEmail: "james.wilson@email.com",
    senderName: "Corporate Rewards Team",
    message: "Thank you for your outstanding performance this year!",
    deliveryMethod: "email",
    validUntil: "2027-06-30",
    code: "GV-2026-00003",
  },
];

export const mockGroupBookingRequests: GroupBookingRequest[] = [
  {
    id: "GB-2026-00001",
    groupSize: 50,
    checkIn: "2026-06-15",
    checkOut: "2026-06-18",
    roomsNeeded: 20,
    eventType: "Wedding",
    contactName: "Jennifer Martinez",
    contactEmail: "jennifer.martinez@email.com",
    contactPhone: "+1 555-0234",
    specialRequests: "Need a beachfront venue for ceremony, welcome dinner for 50 guests, and group spa session for bridal party.",
    status: "pending",
  },
  {
    id: "GB-2026-00002",
    groupSize: 80,
    checkIn: "2026-09-10",
    checkOut: "2026-09-13",
    roomsNeeded: 35,
    eventType: "Corporate Conference",
    contactName: "Robert Thompson",
    contactEmail: "robert.thompson@techcorp.com",
    contactPhone: "+1 555-0345",
    specialRequests: "Require conference room for 80 people, AV equipment, daily coffee breaks, and team building activities.",
    status: "quoted",
  },
  {
    id: "GB-2026-00003",
    groupSize: 30,
    checkIn: "2026-07-20",
    checkOut: "2026-07-27",
    roomsNeeded: 12,
    eventType: "Family Reunion",
    contactName: "Patricia Anderson",
    contactEmail: "patricia.anderson@email.com",
    contactPhone: "+1 555-0456",
    specialRequests: "Multi-generational family with kids and seniors. Need connecting rooms and activities suitable for all ages.",
    status: "confirmed",
  },
];

// Helper function to get booking by ID
export function getBookingById(id: string): Booking | undefined {
  return mockBookings.find(booking => booking.id === id);
}

// Helper function to calculate refund amount
export function calculateRefund(booking: Booking, cancellationDate: Date): {
  refundAmount: number;
  cancellationFee: number;
  refundPercentage: number;
} {
  const checkInDate = new Date(booking.checkIn);
  const hoursUntilCheckIn = (checkInDate.getTime() - cancellationDate.getTime()) / (1000 * 60 * 60);
  
  if (hoursUntilCheckIn >= 48) {
    // Free cancellation
    return {
      refundAmount: booking.pricing.total,
      cancellationFee: 0,
      refundPercentage: 100,
    };
  } else if (hoursUntilCheckIn > 0) {
    // 50% refund
    return {
      refundAmount: booking.pricing.total * 0.5,
      cancellationFee: booking.pricing.total * 0.5,
      refundPercentage: 50,
    };
  } else {
    // No refund (past check-in date)
    return {
      refundAmount: 0,
      cancellationFee: booking.pricing.total,
      refundPercentage: 0,
    };
  }
}

// Guest Profile Mock Data
export const mockGuestProfile = {
  name: "John Anderson",
  email: "john.anderson@email.com",
  phone: "+1 555-0123",
  dateOfBirth: "1985-06-15",
  gender: "Male",
  nationality: "United States",
  profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
};

// Contact Preferences Mock Data
export const mockContactPreferences = {
  emailNotifications: true,
  smsNotifications: true,
  whatsappNotifications: false,
  marketingCommunications: true,
};

// Saved Addresses Mock Data
export const mockAddresses = [
  {
    id: "addr-1",
    type: "home" as const,
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "United States",
  },
  {
    id: "addr-2",
    type: "work" as const,
    street: "456 Business Ave, Suite 200",
    city: "New York",
    state: "NY",
    zipCode: "10002",
    country: "United States",
  },
];

// Emergency Contact Mock Data
export const mockEmergencyContact = {
  name: "Sarah Anderson",
  phone: "+1 555-0124",
  relationship: "Spouse",
};

// Security & Privacy Mock Data
export interface ActiveSession {
  id: string;
  device: string;
  deviceType: "mobile" | "desktop" | "tablet";
  browser: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface ConnectedAccount {
  id: string;
  provider: "google" | "facebook";
  email: string;
  connectedAt: string;
}

export interface SecurityAlert {
  id: string;
  type: "failed_login" | "password_change" | "session_logout";
  message: string;
  timestamp: string;
  location: string;
}

export const mockActiveSessions: ActiveSession[] = [
  {
    id: "session-001",
    device: "Windows PC - Chrome",
    deviceType: "desktop",
    browser: "Chrome 120.0",
    location: "New York, United States",
    ipAddress: "192.168.1.100",
    lastActive: "Active now",
    isCurrent: true,
  },
  {
    id: "session-002",
    device: "iPhone 15 Pro",
    deviceType: "mobile",
    browser: "Safari 17.2",
    location: "New York, United States",
    ipAddress: "192.168.1.105",
    lastActive: "2 hours ago",
    isCurrent: false,
  },
  {
    id: "session-003",
    device: "iPad Air",
    deviceType: "tablet",
    browser: "Safari 17.1",
    location: "Brooklyn, United States",
    ipAddress: "192.168.2.50",
    lastActive: "Yesterday",
    isCurrent: false,
  },
];

export const mockConnectedAccounts: ConnectedAccount[] = [
  {
    id: "acc-001",
    provider: "google",
    email: "john.anderson@gmail.com",
    connectedAt: "Jan 15, 2026",
  },
  {
    id: "acc-002",
    provider: "facebook",
    email: "john.anderson@email.com",
    connectedAt: "Feb 20, 2026",
  },
];

export const mockSecurityAlerts: SecurityAlert[] = [
  {
    id: "alert-001",
    type: "session_logout",
    message: "You were logged out from your iPad device",
    timestamp: "2 days ago",
    location: "Brooklyn, NY",
  },
  {
    id: "alert-002",
    type: "failed_login",
    message: "Failed login attempt detected",
    timestamp: "1 week ago",
    location: "Unknown location",
  },
  {
    id: "alert-003",
    type: "password_change",
    message: "Your password was successfully changed",
    timestamp: "2 weeks ago",
    location: "New York, NY",
  },
];

// Package Reviews Mock Data
export interface PackageReview {
  id: string;
  packageId: number;
  guestName: string;
  guestCountry: string;
  avatar: string;
  rating: number;
  date: string;
  reviewText: string;
  verifiedBooking: boolean;
  travelerType: string;
}

export const packageReviews: PackageReview[] = [
  {
    id: "pkg-rev-001",
    packageId: 1,
    guestName: "Emily & James",
    guestCountry: "United States",
    avatar: "EJ",
    rating: 5,
    date: "1 week ago",
    reviewText: "The Romantic Escape package was absolutely perfect for our anniversary! The overwater bungalow was stunning, and the candlelit beach dinner was magical. Every detail was thoughtfully arranged.",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "pkg-rev-002",
    packageId: 1,
    guestName: "Sophie L.",
    guestCountry: "France",
    avatar: "SL",
    rating: 5,
    date: "2 weeks ago",
    reviewText: "Best honeymoon package ever! The sunset cruise and couples spa were highlights. Staff went above and beyond to make our stay special. Highly recommend!",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "pkg-rev-003",
    packageId: 2,
    guestName: "The Martinez Family",
    guestCountry: "Spain",
    avatar: "MF",
    rating: 5,
    date: "3 weeks ago",
    reviewText: "Family Fun Week exceeded all expectations! Kids loved the club and snorkeling. Garden Villa was spacious and perfect for our family of four. Great value for money!",
    verifiedBooking: true,
    travelerType: "Family",
  },
  {
    id: "pkg-rev-004",
    packageId: 3,
    guestName: "Anna K.",
    guestCountry: "Germany",
    avatar: "AK",
    rating: 5,
    date: "1 month ago",
    reviewText: "The Wellness Retreat was exactly what I needed. Daily spa treatments and yoga sessions were incredible. Left feeling completely rejuvenated!",
    verifiedBooking: true,
    travelerType: "Solo",
  },
  {
    id: "pkg-rev-005",
    packageId: 4,
    guestName: "Mike & Sarah",
    guestCountry: "Australia",
    avatar: "MS",
    rating: 4,
    date: "2 weeks ago",
    reviewText: "Adventure Seeker package was thrilling! Diving and jet ski were amazing. Only wish it was a bit longer. Would definitely book again!",
    verifiedBooking: true,
    travelerType: "Couple",
  },
  {
    id: "pkg-rev-006",
    packageId: 5,
    guestName: "David & Lisa",
    guestCountry: "United Kingdom",
    avatar: "DL",
    rating: 5,
    date: "1 week ago",
    reviewText: "Honeymoon Bliss package was worth every penny! Presidential Suite with private pool was incredible. Butler service was impeccable. Unforgettable experience!",
    verifiedBooking: true,
    travelerType: "Couple",
  },
];

// ============================================
// ITINERARY BUILDER DATA
// ============================================

export interface TimeSlot {
  time: string;
  available: boolean;
  capacity?: number;
  remaining?: number;
}

export interface ServiceWithTimeSlots {
  serviceId: string;
  serviceName: string;
  type: 'dining' | 'spa' | 'activity' | 'experience';
  duration: number; // minutes
  price: number;
  image: string;
  timeSlots: TimeSlot[];
  category?: string;
}

// Time slots for different service types
export const diningTimeSlots: ServiceWithTimeSlots[] = [
  {
    serviceId: "dining-breakfast",
    serviceName: "Breakfast Buffet",
    type: "dining",
    duration: 90,
    price: 35,
    image: "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=400&q=80",
    category: "Dining",
    timeSlots: [
      { time: "07:00", available: true, capacity: 50, remaining: 12 },
      { time: "08:00", available: true, capacity: 50, remaining: 8 },
      { time: "09:00", available: true, capacity: 50, remaining: 25 },
      { time: "10:00", available: true, capacity: 50, remaining: 40 },
    ],
  },
  {
    serviceId: "dining-lunch",
    serviceName: "Poolside Lunch",
    type: "dining",
    duration: 60,
    price: 45,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80",
    category: "Dining",
    timeSlots: [
      { time: "12:00", available: true, capacity: 40, remaining: 15 },
      { time: "13:00", available: true, capacity: 40, remaining: 5 },
      { time: "14:00", available: true, capacity: 40, remaining: 20 },
      { time: "15:00", available: true, capacity: 40, remaining: 35 },
    ],
  },
  {
    serviceId: "dining-dinner",
    serviceName: "Fine Dining Experience",
    type: "dining",
    duration: 120,
    price: 85,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    category: "Dining",
    timeSlots: [
      { time: "18:00", available: true, capacity: 30, remaining: 8 },
      { time: "19:00", available: true, capacity: 30, remaining: 2 },
      { time: "20:00", available: true, capacity: 30, remaining: 12 },
      { time: "21:00", available: true, capacity: 30, remaining: 25 },
    ],
  },
];

export const spaTimeSlots: ServiceWithTimeSlots[] = [
  {
    serviceId: "spa-massage",
    serviceName: "Swedish Massage",
    type: "spa",
    duration: 60,
    price: 120,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80",
    category: "Spa & Wellness",
    timeSlots: [
      { time: "09:00", available: true },
      { time: "10:00", available: true },
      { time: "11:00", available: false },
      { time: "12:00", available: true },
      { time: "14:00", available: true },
      { time: "15:00", available: true },
      { time: "16:00", available: true },
      { time: "17:00", available: false },
      { time: "18:00", available: true },
      { time: "19:00", available: true },
    ],
  },
  {
    serviceId: "spa-facial",
    serviceName: "Luxury Facial Treatment",
    type: "spa",
    duration: 90,
    price: 150,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80",
    category: "Spa & Wellness",
    timeSlots: [
      { time: "09:00", available: true },
      { time: "10:30", available: true },
      { time: "12:00", available: false },
      { time: "14:00", available: true },
      { time: "15:30", available: true },
      { time: "17:00", available: true },
    ],
  },
  {
    serviceId: "spa-couples",
    serviceName: "Couples Spa Package",
    type: "spa",
    duration: 120,
    price: 280,
    image: "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=400&q=80",
    category: "Spa & Wellness",
    timeSlots: [
      { time: "10:00", available: true },
      { time: "12:00", available: true },
      { time: "14:00", available: false },
      { time: "16:00", available: true },
      { time: "18:00", available: true },
    ],
  },
];

export const activityTimeSlots: ServiceWithTimeSlots[] = [
  {
    serviceId: "activity-yoga",
    serviceName: "Morning Yoga Session",
    type: "activity",
    duration: 60,
    price: 25,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
    category: "Activities",
    timeSlots: [
      { time: "06:00", available: true, capacity: 20, remaining: 8 },
      { time: "07:00", available: true, capacity: 20, remaining: 5 },
      { time: "08:00", available: true, capacity: 20, remaining: 15 },
    ],
  },
  {
    serviceId: "activity-fitness",
    serviceName: "Personal Training Session",
    type: "activity",
    duration: 60,
    price: 80,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
    category: "Activities",
    timeSlots: [
      { time: "06:00", available: true },
      { time: "07:00", available: true },
      { time: "08:00", available: false },
      { time: "09:00", available: true },
      { time: "17:00", available: true },
      { time: "18:00", available: true },
      { time: "19:00", available: true },
    ],
  },
  {
    serviceId: "activity-tennis",
    serviceName: "Tennis Court Booking",
    type: "activity",
    duration: 60,
    price: 40,
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=80",
    category: "Activities",
    timeSlots: [
      { time: "07:00", available: true },
      { time: "08:00", available: true },
      { time: "09:00", available: false },
      { time: "10:00", available: true },
      { time: "16:00", available: true },
      { time: "17:00", available: true },
      { time: "18:00", available: false },
    ],
  },
];

// AI-generated itinerary templates
export interface AIItineraryTemplate {
  id: string;
  name: string;
  description: string;
  travelType: 'romantic' | 'family' | 'business' | 'wellness' | 'adventure';
  duration: number; // days
  items: Array<{
    day: number;
    time: string;
    serviceId: string;
    serviceName: string;
    type: string;
    duration: number;
    price: number;
    reason: string; // Why AI suggests this
  }>;
  totalCost: number;
  tags: string[];
}

export const aiItineraryTemplates: AIItineraryTemplate[] = [
  {
    id: "ai-romantic-3d",
    name: "Romantic Getaway - 3 Days",
    description: "Perfect for couples seeking relaxation and romance",
    travelType: "romantic",
    duration: 3,
    items: [
      // Day 1
      { day: 1, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Start your day with a leisurely breakfast" },
      { day: 1, time: "11:00", serviceId: "spa-couples", serviceName: "Couples Spa Package", type: "spa", duration: 120, price: 280, reason: "Relax together with a couples massage" },
      { day: 1, time: "19:00", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Romantic candlelit dinner" },
      
      // Day 2
      { day: 2, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Energize for the day ahead" },
      { day: 2, time: "17:00", serviceId: "exp-sunset-cruise", serviceName: "Sunset Cruise", type: "experience", duration: 120, price: 180, reason: "Unforgettable sunset views together" },
      { day: 2, time: "20:00", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Another romantic evening" },
      
      // Day 3
      { day: 3, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Final morning together" },
      { day: 3, time: "10:00", serviceId: "spa-massage", serviceName: "Swedish Massage", type: "spa", duration: 60, price: 120, reason: "Relaxing farewell treatment" },
    ],
    totalCost: 855,
    tags: ["Couples", "Relaxation", "Romance", "Spa"],
  },
  {
    id: "ai-family-4d",
    name: "Family Fun - 4 Days",
    description: "Action-packed itinerary for families with children",
    travelType: "family",
    duration: 4,
    items: [
      // Day 1
      { day: 1, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Fuel up for adventure" },
      { day: 1, time: "10:00", serviceId: "exp-snorkeling", serviceName: "Snorkeling Adventure", type: "experience", duration: 180, price: 120, reason: "Kids love underwater exploration" },
      { day: 1, time: "19:00", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Family dinner" },
      
      // Day 2
      { day: 2, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Start the day right" },
      { day: 2, time: "14:00", serviceId: "exp-water-sports", serviceName: "Water Sports Package", type: "experience", duration: 120, price: 150, reason: "Exciting water activities" },
      { day: 2, time: "19:00", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Evening meal together" },
      
      // Day 3
      { day: 3, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Morning energy boost" },
      { day: 3, time: "10:00", serviceId: "exp-island-tour", serviceName: "Island Discovery Tour", type: "experience", duration: 240, price: 200, reason: "Explore local culture and nature" },
      { day: 3, time: "19:00", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Dinner time" },
      
      // Day 4
      { day: 4, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Last breakfast" },
      { day: 4, time: "12:00", serviceId: "dining-lunch", serviceName: "Poolside Lunch", type: "dining", duration: 60, price: 45, reason: "Relaxing final meal" },
    ],
    totalCost: 910,
    tags: ["Family", "Adventure", "Activities", "Kids-Friendly"],
  },
  {
    id: "ai-wellness-3d",
    name: "Wellness Retreat - 3 Days",
    description: "Rejuvenate your mind, body, and soul",
    travelType: "wellness",
    duration: 3,
    items: [
      // Day 1
      { day: 1, time: "06:00", serviceId: "activity-yoga", serviceName: "Morning Yoga Session", type: "activity", duration: 60, price: 25, reason: "Start with mindful movement" },
      { day: 1, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Healthy breakfast options" },
      { day: 1, time: "10:00", serviceId: "spa-massage", serviceName: "Swedish Massage", type: "spa", duration: 60, price: 120, reason: "Release tension and stress" },
      { day: 1, time: "14:00", serviceId: "spa-facial", serviceName: "Luxury Facial Treatment", type: "spa", duration: 90, price: 150, reason: "Skin rejuvenation" },
      
      // Day 2
      { day: 2, time: "06:00", serviceId: "activity-yoga", serviceName: "Morning Yoga Session", type: "activity", duration: 60, price: 25, reason: "Continue your practice" },
      { day: 2, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Nutritious start" },
      { day: 2, time: "10:00", serviceId: "activity-fitness", serviceName: "Personal Training Session", type: "activity", duration: 60, price: 80, reason: "Personalized fitness guidance" },
      { day: 2, time: "15:00", serviceId: "spa-massage", serviceName: "Swedish Massage", type: "spa", duration: 60, price: 120, reason: "Deep relaxation" },
      
      // Day 3
      { day: 3, time: "06:00", serviceId: "activity-yoga", serviceName: "Morning Yoga Session", type: "activity", duration: 60, price: 25, reason: "Final mindful session" },
      { day: 3, time: "08:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Farewell breakfast" },
      { day: 3, time: "10:00", serviceId: "spa-facial", serviceName: "Luxury Facial Treatment", type: "spa", duration: 90, price: 150, reason: "Glowing skin to take home" },
    ],
    totalCost: 800,
    tags: ["Wellness", "Spa", "Yoga", "Relaxation", "Self-Care"],
  },
  {
    id: "ai-business-2d",
    name: "Business Traveler - 2 Days",
    description: "Efficient schedule for business travelers",
    travelType: "business",
    duration: 2,
    items: [
      // Day 1
      { day: 1, time: "07:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Quick, efficient breakfast" },
      { day: 1, time: "12:00", serviceId: "dining-lunch", serviceName: "Poolside Lunch", type: "dining", duration: 60, price: 45, reason: "Working lunch option" },
      { day: 1, time: "18:00", serviceId: "activity-fitness", serviceName: "Personal Training Session", type: "activity", duration: 60, price: 80, reason: "Stay fit during travel" },
      { day: 1, time: "19:30", serviceId: "dining-dinner", serviceName: "Fine Dining Experience", type: "dining", duration: 120, price: 85, reason: "Business dinner setting" },
      
      // Day 2
      { day: 2, time: "07:00", serviceId: "dining-breakfast", serviceName: "Breakfast Buffet", type: "dining", duration: 90, price: 35, reason: "Early start" },
      { day: 2, time: "12:00", serviceId: "dining-lunch", serviceName: "Poolside Lunch", type: "dining", duration: 60, price: 45, reason: "Midday break" },
      { day: 2, time: "17:00", serviceId: "spa-massage", serviceName: "Swedish Massage", type: "spa", duration: 60, price: 120, reason: "Unwind after meetings" },
    ],
    totalCost: 445,
    tags: ["Business", "Efficient", "Productive", "Networking"],
  },
];

// Helper function to generate AI suggestions based on preferences
export function generateAISuggestions(
  checkIn: string,
  checkOut: string,
  travelType: 'romantic' | 'family' | 'business' | 'wellness' | 'adventure',
  preferences?: {
    likesActivities?: boolean;
    likesSpa?: boolean;
    dietaryRestrictions?: string[];
  }
): AIItineraryTemplate | null {
  const nights = Math.ceil(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Find matching template
  const template = aiItineraryTemplates.find(
    t => t.travelType === travelType && t.duration === nights
  );
  
  return template || aiItineraryTemplates[0]; // Fallback to first template
}
