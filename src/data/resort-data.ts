// Suite Room Images
import suite1 from "@/assets/rooms/suite/DSC04930.jpg.jpeg";
import suite2 from "@/assets/rooms/suite/DSC04932.jpg.jpeg";
import suite3 from "@/assets/rooms/suite/DSC04937.jpg.jpeg";
import suite4 from "@/assets/rooms/suite/DSC04939.jpg.jpeg";
import suite5 from "@/assets/rooms/suite/DSC04941.jpg.jpeg";
import suite6 from "@/assets/rooms/suite/DSC04943.jpg.jpeg";

// Deluxe Room Images
import deluxe1 from "@/assets/rooms/deluxe/DSC04977.jpg.jpeg";
import deluxe2 from "@/assets/rooms/deluxe/DSC04979.jpg.jpeg";
import deluxe3 from "@/assets/rooms/deluxe/DSC04982.jpg.jpeg";
import deluxe4 from "@/assets/rooms/deluxe/DSC04996.jpg.jpeg";

// Standard Room Images
import standard1 from "@/assets/rooms/standard/DSC05008.jpg.jpeg";
import standard2 from "@/assets/rooms/standard/DSC05011.jpg.jpeg";
import standard3 from "@/assets/rooms/standard/DSC05026.jpg.jpeg";
import standard4 from "@/assets/rooms/standard/DSC05028.jpg.jpeg";

// Dormitory Images
import dormitory1 from "@/assets/rooms/dormitory/DSC04955.jpg.jpeg";
import dormitory2 from "@/assets/rooms/dormitory/DSC04992.jpg.jpeg";

export const navLinks = [
  { label: "Home", href: "#hero", route: "/" },
  { label: "About", href: "#about", route: "/about" },
  { label: "Rooms", href: "#rooms", route: "/rooms" },
  { label: "Facilities", href: "#facilities" },
  { label: "Events", href: "#banquet", route: "/banquet" },
  { label: "Gallery", href: "#gallery", route: "/gallery" },
  { label: "Contact", href: "#contact" },
];

export type Room = {
  name: string;
  description: string;
  images: string[];
  price: number;
  amenities: string[];
};

export const rooms: Room[] = [
  {
    name: "Suite Rooms",
    description: "A retreat featuring a private balcony with panoramic hill views.",
    images: [suite2, suite1, suite3, suite4, suite5, suite6],
    price: 450,
    amenities: ["King Bed", "Hill View", "Private Balcony", "Air Conditioning"],
  },
  {
    name: "Deluxe Room",
    description: "Spacious and elegantly appointed, featuring natural materials, garden views, and all the comforts for a rejuvenating stay. The rain shower and plush queen bed make every morning feel like the start of a perfect day.",
    images: [deluxe3, deluxe1, deluxe2, deluxe4],
    price: 320,
    amenities: ["Queen Bed", "Garden View", "Rain Shower", "Work Desk", "Smart TV"],
  },
  {
    name: "Standard Room",
    description: "A cozy haven blending comfort with style, perfect for travelers seeking quality rest in a serene, nature-inspired setting. Thoughtfully designed with everything you need and nothing you don't.",
    images: [standard3, standard1, standard2, standard4],
    price: 180,
    amenities: ["Double Bed", "Courtyard View", "En-suite Bath", "WiFi", "Safe"],
  },
  {
    name: "Dormitory",
    description: "Your own secluded paradise with a private infinity pool, lush tropical garden, and dedicated butler service for an unforgettable escape. Wake up to birdsong and dip into your pool before breakfast arrives at your door.",
    images: [dormitory1, dormitory2],
    price: 750,
    amenities: ["Master Suite", "Private Pool", "Butler Service", "Kitchen", "Garden"],
  },
];

export const facilities = [
  { icon: "Wifi", title: "Free WiFi", description: "Stay connected with high-speed internet throughout the resort." },
  { icon: "Car", title: "Airport Pickup", description: "Convenient airport pickup service for a hassle-free start to your stay." },
  { icon: "Presentation", title: "Conference Hall", description: "Elegant meeting spaces for corporate events and celebrations." },
  { icon: "ShieldCheck", title: "Onsite Parking", description: "Free parking spaces available on the premise." },   
];

export const experiences = [
  {
    title: "Water Sports",
    description: "Kayaking, snorkeling, and jet skiing in crystal-clear waters.",
    image: "https://images.unsplash.com/photo-1530053969600-caed2596d242?w=800&q=80",
  },
  {
    title: "Nature Walks",
    description: "Guided treks through lush tropical forests and hidden trails.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
  },
  {
    title: "Candlelight Dinners",
    description: "Romantic beachside dining under a canopy of stars.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
  {
    title: "Cultural Experiences",
    description: "Immerse yourself in local traditions, art, and heritage.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    title: "Adventure Activities",
    description: "Rock climbing, zip-lining, and thrilling outdoor excursions.",
    image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800&q=80",
  },
];

export const testimonials = [
  {
    name: "Victoria Hartwell",
    location: "London, UK",
    rating: 5,
    review: "An absolutely transcendent experience. Every detail, from the arrival to the farewell, was orchestrated with impeccable taste and genuine warmth.",
  },
  {
    name: "James & Elena Moretti",
    location: "Milan, Italy",
    rating: 5,
    review: "We celebrated our anniversary here and it exceeded every expectation. The private villa was paradise, and the staff made us feel like royalty.",
  },
  {
    name: "Aisha Nakamura",
    location: "Tokyo, Japan",
    rating: 5,
    review: "The spa treatments were world-class, and waking up to ocean views each morning was pure bliss. I'm already planning my return visit.",
  },
  {
    name: "Robert Chen",
    location: "San Francisco, USA",
    rating: 4,
    review: "Stunning property with exceptional service. The fine dining restaurant rivals the best in any major city. A true hidden gem.",
  },
];

export const attractions = [
  {
    name: "Coral Bay Beach",
    category: "Beach",
    distance: "2 km",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80",
  },
  {
    name: "Emerald Hills Viewpoint",
    category: "Hills",
    distance: "8 km",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80",
  },
  {
    name: "Botanical Gardens",
    category: "Park",
    distance: "5 km",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80",
  },
  {
    name: "Heritage Market",
    category: "Market",
    distance: "3 km",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&q=80",
  },
  {
    name: "Ancient Temple Ruins",
    category: "Landmark",
    distance: "12 km",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=400&q=80",
  },
  {
    name: "Sunset Marina",
    category: "Beach",
    distance: "4 km",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80",
  },
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", alt: "Resort exterior", category: "Exterior" },
  { src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80", alt: "Luxury villa", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", alt: "Infinity pool", category: "Pool" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", alt: "Fine dining", category: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80", alt: "Suite interior", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", alt: "Beach view", category: "Exterior" },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80", alt: "Pool at night", category: "Pool" },
  { src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", alt: "Resort night view", category: "Exterior" },
  { src: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80", alt: "Spa treatment", category: "Spa" },
  { src: "https://images.unsplash.com/photo-1559599189-fe84dea4eb79?w=800&q=80", alt: "Beach cabana", category: "Exterior" },
];

export const specialOffers = [
  {
    title: "Honeymoon Escape",
    description: "Celebrate love in paradise with our exclusive honeymoon package.",
    highlights: ["5 nights in Private Villa", "Couples spa treatment", "Candlelight beach dinner", "Sunset cruise"],
    price: "From $2,800",
    badge: "Most Popular",
  },
  {
    title: "Weekend Getaway",
    description: "Recharge with a luxurious weekend retreat from the everyday hustle.",
    highlights: ["2 nights in Deluxe Room", "Breakfast included", "One spa session", "Late checkout"],
    price: "From $699",
    badge: null,
  },
  {
    title: "Family Adventure",
    description: "Create unforgettable memories with activities for every age.",
    highlights: ["4 nights in Luxury Suite", "Kids club access", "Family excursion", "All meals included"],
    price: "From $1,950",
    badge: "Best Value",
  },
  {
    title: "Seasonal Special",
    description: "Limited-time offer with exclusive perks and premium upgrades.",
    highlights: ["3 nights any room", "Room upgrade", "Airport transfer", "20% off dining"],
    price: "From $899",
    badge: "Limited Time",
  },
];

export const banquetHall = {
  name: "The Highlands Banquet Hall",
  tagline: "Where every celebration meets the clouds",
  description:
    "Perched amidst the mist-draped highlands of Vagamon, our signature event space is a canvas for life's most meaningful celebrations. From grand weddings and gala dinners to intimate corporate retreats, The Highlands Banquet Hall blends timeless elegance with the raw beauty of the Western Ghats.",
  heroImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=80",
  images: [
    { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80", alt: "Grand banquet setup", category: "Banquet" },
    { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80", alt: "Elegant event setting", category: "Events" },
    { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80", alt: "Wedding reception", category: "Wedding" },
    { src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80", alt: "Corporate boardroom", category: "Corporate" },
    { src: "https://images.unsplash.com/photo-1478146059778-26597a1fd0d8?w=900&q=80", alt: "Gala dinner setup", category: "Dining" },
    { src: "https://images.unsplash.com/photo-1561912774-79769a0a0a7a?w=900&q=80", alt: "Conference hall", category: "Corporate" },
  ],
  capacity: [
    { layout: "Banquet Style", guests: 300, icon: "UtensilsCrossed" },
    { layout: "Theatre Style", guests: 450, icon: "Rows" },
    { layout: "Cocktail Reception", guests: 500, icon: "Wine" },
    { layout: "Boardroom Setup", guests: 40, icon: "BriefcaseBusiness" },
  ],
  features: [
    "State-of-the-art AV equipment & professional lighting rig",
    "Dedicated events coordinator from planning to execution",
    "In-house catering with customizable menus",
    "Bridal suite and VIP green rooms",
    "Valet parking for up to 200 vehicles",
    "Outdoor lawn extension for cocktail hours",
    "High-speed WiFi and live-streaming capability",
    "Flexible floor plans for any occasion",
  ],
  eventTypes: [
    { title: "Weddings & Receptions", description: "From intimate ceremonies to grand celebrations, we craft the perfect backdrop for your forever moment.", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80" },
    { title: "Corporate Events", description: "Productive conferences, product launches, and team retreats — elevated by world-class hospitality.", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80" },
    { title: "Gala Dinners", description: "Exquisite multi-course dining experiences paired with flawless ambiance and live entertainment.", image: "https://images.unsplash.com/photo-1478146059778-26597a1fd0d8?w=600&q=80" },
  ],
};
