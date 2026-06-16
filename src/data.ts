export type Room = {
  id: string;
  name: string;
  category: "deluxe" | "executive" | "penthouse";
  price: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: string;
  tagline: string;
  description: string;
  amenities: string[];
  images: string[];
  location: string;
  rating: number;
  reviews: number;
};

export const CATEGORY_META: Record<Room["category"], { label: string; priceFrom: number }> = {
  deluxe: { label: "Deluxe Rooms", priceFrom: 180 },
  executive: { label: "Executive Suites", priceFrom: 320 },
  penthouse: { label: "Penthouse Collection", priceFrom: 650 },
};

/** 20 suites across three tiers — the full Meridian Crest catalog. */
export const ROOMS: Room[] = [
  // ─────────── DELUXE  (180–270) ───────────
  {
    id: "del-01-cedar",
    name: "Cedar Deluxe",
    category: "deluxe",
    price: 180,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Refined simplicity for the modern traveler.",
    location: "Aspen, Colorado",
    description:
      "A serene retreat bathed in natural light, the Cedar Deluxe pairs thoughtful minimalism with tactile luxury. Custom linens, a rain shower, and curated local art create an enveloping sense of calm after a day in the mountains.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer"],
    images: ["/deluxe.jpg", "/executive.jpg", "/penthouse-2.jpg"],
    rating: 4.78,
    reviews: 42,
  },
  {
    id: "del-02-alpine",
    name: "Alpine Deluxe",
    category: "deluxe",
    price: 195,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Peak-facing calm, custom wool upholstery.",
    location: "Aspen, Colorado",
    description:
      "Facing Ajax Peak, the Alpine Deluxe layers wool, ash, and travertine for a quietly grounded sanctuary. Over-sized reading chair, integrated desk, and a soaking tub.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer", "Espresso Machine"],
    images: ["/deluxe.jpg", "/penthouse-3.jpg", "/executive.jpg"],
    rating: 4.74,
    reviews: 36,
  },
  {
    id: "del-03-spruce",
    name: "Spruce Deluxe",
    category: "deluxe",
    price: 200,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "A green-hued hideaway on the third floor.",
    location: "Aspen, Colorado",
    description:
      "Spruce-clad accent walls and forest-green mohair lend a distinct mountain-modern mood. Juliet balcony opens onto Copper Gulch.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer"],
    images: ["/executive.jpg", "/deluxe.jpg", "/penthouse-2.jpg"],
    rating: 4.72,
    reviews: 29,
  },
  {
    id: "del-04-birch",
    name: "Birch Deluxe",
    category: "deluxe",
    price: 210,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Light, bright, and quietly nordic-inflected.",
    location: "Aspen, Colorado",
    description:
      "Bleached-oak joinery, white linens, and a floating stone vanity give the Birch a clear, restful sensibility. Walk-in rain shower.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer", "Bathtub"],
    images: ["/deluxe.jpg", "/penthouse-2.jpg", "/executive.jpg"],
    rating: 4.80,
    reviews: 51,
  },
  {
    id: "del-05-juniper",
    name: "Juniper Deluxe",
    category: "deluxe",
    price: 220,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Corner aspect, two-way fireplace.",
    location: "Aspen, Colorado",
    description:
      "A corner room with dual exposure and a two-way fireplace shared between the sleeping area and the bathroom's deep soaking tub.",
    amenities: ["Wi-Fi", "Smart TV", "Fireplace", "Free Parking", "Hair Dryer", "Bathtub"],
    images: ["/executive.jpg", "/penthouse-3.jpg", "/deluxe.jpg"],
    rating: 4.83,
    reviews: 62,
  },
  {
    id: "del-06-aspen-king",
    name: "Aspen King Deluxe",
    category: "deluxe",
    price: 240,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Our signature king-bed chamber.",
    location: "Aspen, Colorado",
    description:
      "The Aspen King pairs a handcrafted walnut king bed with a window-side banquette and a generous dressing foyer. The quietest floor in the house.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer", "Walk-in Closet"],
    images: ["/deluxe.jpg", "/executive.jpg", "/penthouse-3.jpg"],
    rating: 4.86,
    reviews: 78,
  },
  {
    id: "del-07-terrace",
    name: "Terrace Deluxe",
    category: "deluxe",
    price: 260,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "Private terrace, small but yours.",
    location: "Aspen, Colorado",
    description:
      "Step out onto a private bluestone terrace with a bistro set for two and mountain laurel planters. Interior matches the Cedar spec.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Private Terrace", "Hair Dryer"],
    images: ["/penthouse-3.jpg", "/deluxe.jpg", "/executive.jpg"],
    rating: 4.81,
    reviews: 44,
  },
  {
    id: "del-08-marble",
    name: "Marble Deluxe",
    category: "deluxe",
    price: 270,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: "1 Bathroom",
    tagline: "An all-marble bath and bronze fittings.",
    location: "Aspen, Colorado",
    description:
      "The generous bath is clad book-matched Calacatta marble and finished with unlacquered brass. A quiet luxury offering within the Deluxe tier.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Free Parking", "Hair Dryer", "Heated Floors"],
    images: ["/penthouse-2.jpg", "/deluxe.jpg", "/executive.jpg"],
    rating: 4.89,
    reviews: 55,
  },

  // ─────────── EXECUTIVE  (320–450) ───────────
  {
    id: "exe-01-copper",
    name: "Copper Executive",
    category: "executive",
    price: 320,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "Space to work. Space to dream.",
    location: "Aspen, Colorado",
    description:
      "A private sleeping chamber with a generous living area, dedicated desk, and kitchenette. Espresso machine, integrated sound, and a lounge framing alpine views.",
    amenities: ["Wi-Fi", "Smart TV", "Air Conditioning", "Kitchenette", "Mini-bar", "Espresso Machine"],
    images: ["/executive.jpg", "/deluxe.jpg", "/penthouse-3.jpg"],
    rating: 4.85,
    reviews: 73,
  },
  {
    id: "exe-02-summit",
    name: "Summit Executive",
    category: "executive",
    price: 345,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "Ski-in convenience at lift line level.",
    location: "Aspen, Colorado",
    description:
      "Direct ski access via our private bridge, a gear room with boot warmers, and a separate powder bath for apres-ski traffic.",
    amenities: ["Wi-Fi", "Smart TV", "Ski Storage", "Kitchenette", "Mini-bar", "Boot Warmers"],
    images: ["/executive.jpg", "/penthouse-3.jpg", "/deluxe.jpg"],
    rating: 4.82,
    reviews: 61,
  },
  {
    id: "exe-03-maroon",
    name: "Maroon Bells Executive",
    category: "executive",
    price: 370,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "Named for the bells, designed for the view.",
    location: "Aspen, Colorado",
    description:
      "Floor-to-ceiling south glass frames the Maroon Bells. The living area rotates around a monolithic marble fireplace.",
    amenities: ["Wi-Fi", "Smart TV", "Fireplace", "Kitchenette", "Mini-bar", "Espresso Machine"],
    images: ["/penthouse-1.jpg", "/executive.jpg", "/deluxe.jpg"],
    rating: 4.90,
    reviews: 84,
  },
  {
    id: "exe-04-roaring",
    name: "Roaring Fork Executive",
    category: "executive",
    price: 380,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "River-facing, wrap-around balcony.",
    location: "Aspen, Colorado",
    description:
      "A 35-foot wraparound balcony sits above the Roaring Fork river. Sleeping chamber and lounge separated by pocketing oak doors.",
    amenities: ["Wi-Fi", "Smart TV", "Balcony", "Kitchenette", "Mini-bar", "Espresso Machine"],
    images: ["/executive.jpg", "/penthouse-1.jpg", "/penthouse-3.jpg"],
    rating: 4.87,
    reviews: 69,
  },
  {
    id: "exe-05-wagner",
    name: "Wagner Executive",
    category: "executive",
    price: 395,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "A writer's suite with library nook.",
    location: "Aspen, Colorado",
    description:
      "Two walls of bookshelves, a vintage writing desk, and an Eames lounger — a suite for guests who like long mornings and longer sentences.",
    amenities: ["Wi-Fi", "Smart TV", "Library", "Kitchenette", "Mini-bar", "Record Player"],
    images: ["/penthouse-3.jpg", "/executive.jpg", "/deluxe.jpg"],
    rating: 4.88,
    reviews: 52,
  },
  {
    id: "exe-06-independence",
    name: "Independence Executive",
    category: "executive",
    price: 420,
    maxGuests: 4,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "A queen sleeper sofa extends capacity to four.",
    location: "Aspen, Colorado",
    description:
      "For small families: the Independence adds a queen sleeper sofa in the lounge, plus an integrated media cabinet and two full closets.",
    amenities: ["Wi-Fi", "Smart TV", "Sofa Bed", "Kitchenette", "Mini-bar", "Espresso Machine"],
    images: ["/executive.jpg", "/deluxe.jpg", "/penthouse-3.jpg"],
    rating: 4.80,
    reviews: 47,
  },
  {
    id: "exe-07-conundrum",
    name: "Conundrum Executive",
    category: "executive",
    price: 450,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: "1.5 Bathrooms",
    tagline: "Hot-springs inspired soaking tub as focal point.",
    location: "Aspen, Colorado",
    description:
      "A hammered-copper soaking tub anchors the suite, visible from the lounge through a glass-brick wall. Named for the famous hot-springs trail.",
    amenities: ["Wi-Fi", "Smart TV", "Soaking Tub", "Kitchenette", "Mini-bar", "Heated Floors"],
    images: ["/penthouse-2.jpg", "/executive.jpg", "/deluxe.jpg"],
    rating: 4.91,
    reviews: 88,
  },

  // ─────────── PENTHOUSE  (650–980) ───────────
  {
    id: "pen-01-continental",
    name: "Continental Penthouse",
    category: "penthouse",
    price: 650,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: "2.5 Bathrooms",
    tagline: "The apex of mountain modernism.",
    location: "Aspen, Colorado",
    description:
      "Crowning the property, the Continental Penthouse is a panoramic two-bedroom sanctuary with a private jacuzzi, dedicated butler, and floor-to-ceiling glass framing the Rockies in every direction.",
    amenities: ["Wi-Fi", "Private Jacuzzi", "Panoramic View", "24/7 Butler", "Chef's Kitchen"],
    images: ["/penthouse-1.jpg", "/penthouse-2.jpg", "/penthouse-3.jpg"],
    rating: 4.92,
    reviews: 128,
  },
  {
    id: "pen-02-silver-queen",
    name: "Silver Queen Penthouse",
    category: "penthouse",
    price: 720,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: "2.5 Bathrooms",
    tagline: "Named for Aspen's original mining claim.",
    location: "Aspen, Colorado",
    description:
      "Two bedrooms flank a generous great-room with a 14-foot vaulted ceiling. The powder bath features a hand-painted silver-leaf mural.",
    amenities: ["Wi-Fi", "Private Jacuzzi", "Panoramic View", "24/7 Butler", "Chef's Kitchen", "Wine Fridge"],
    images: ["/penthouse-1.jpg", "/penthouse-3.jpg", "/penthouse-2.jpg"],
    rating: 4.93,
    reviews: 104,
  },
  {
    id: "pen-03-ruthie's",
    name: "Ruthie's Run Penthouse",
    category: "penthouse",
    price: 780,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: "2.5 Bathrooms",
    tagline: "Ski-in via Ruthie's at door 4.",
    location: "Aspen, Colorado",
    description:
      "The ultimate ski-in penthouse. A private gear valet, outdoor hot tub slope-side, and a breakfast nook that watches first chair load.",
    amenities: ["Wi-Fi", "Hot Tub", "Ski-in/Ski-out", "24/7 Butler", "Chef's Kitchen"],
    images: ["/executive.jpg", "/penthouse-1.jpg", "/penthouse-2.jpg"],
    rating: 4.95,
    reviews: 92,
  },
  {
    id: "pen-04-pyramid",
    name: "Pyramid Peak Penthouse",
    category: "penthouse",
    price: 840,
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: "2.5 Bathrooms",
    tagline: "Our highest-altitude offering.",
    location: "Aspen, Colorado",
    description:
      "Top floor, northwest exposure, 180-degree glass. The en-suite primary bath features a steam room and a slab-marble vanity for two.",
    amenities: ["Wi-Fi", "Steam Room", "Panoramic View", "24/7 Butler", "Chef's Kitchen", "Wine Fridge"],
    images: ["/penthouse-1.jpg", "/penthouse-2.jpg", "/executive.jpg"],
    rating: 4.94,
    reviews: 116,
  },
  {
    id: "pen-05-sundance",
    name: "Sundance Penthouse",
    category: "penthouse",
    price: 920,
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: "2.5 Bathrooms",
    tagline: "Three-sided terrace, outdoor fireplace.",
    location: "Aspen, Colorado",
    description:
      "The Sundance wraps three sides of the building with a heated terrace and an outdoor linear fireplace. Two bed chambers, a study, and a media room.",
    amenities: ["Wi-Fi", "Terrace Fireplace", "Panoramic View", "24/7 Butler", "Chef's Kitchen", "Media Room"],
    images: ["/penthouse-3.jpg", "/penthouse-1.jpg", "/penthouse-2.jpg"],
    rating: 4.96,
    reviews: 132,
  },
  {
    id: "pen-06-crest",
    name: "The Crest Penthouse",
    category: "penthouse",
    price: 980,
    maxGuests: 6,
    bedrooms: 2,
    bathrooms: "3 Bathrooms",
    tagline: "The namesake. The whole top floor.",
    location: "Aspen, Colorado",
    description:
      "Our flagship. The entire fifth floor is one suite — three bathrooms, two bed chambers, a grand salon, a dining room seating eight, and a dedicated rooftop observatory with Celestron telescope.",
    amenities: ["Wi-Fi", "Rooftop Observatory", "Private Jacuzzi", "24/7 Butler", "Chef's Kitchen", "Dining Room"],
    images: ["/penthouse-1.jpg", "/penthouse-3.jpg", "/penthouse-2.jpg"],
    rating: 4.98,
    reviews: 156,
  },
];

export type Booking = {
  id: string;
  confirmation: string;
  roomName: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number;
  paymentMethod: "hotel" | "online";
  status: "CONFIRMED" | "PENDING_HOTEL_PAYMENT" | "CHECKED_IN" | "COMPLETED" | "CANCELLED";
  createdAt: string;
};

export const TESTIMONIALS = [
  {
    name: "Eleanor Whitfield",
    initials: "EW",
    date: "2 weeks ago",
    text: "An extraordinary stay. The attention to detail — from the welcome note to the turn-down service — felt genuinely personal.",
  },
  {
    name: "Marcus Chen",
    initials: "MC",
    date: "1 month ago",
    text: "The Penthouse is a masterpiece. Waking up to that view with coffee prepared by the butler is a memory I'll keep.",
  },
];

/* ----------------------------------------------------------------------
 *  Demo seed for the Admin Dashboard
 *  --------------------------------------------------------------------
 *  Six pre-existing reservations so the staff console has data to render
 *  before any guest has actually booked.  Replaced with real backend
 *  data once the React app is wired to `GET /api/bookings`.
 * ------------------------------------------------------------------- */
export function seedBookings(): Booking[] {
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const today = new Date();
  const plus = (n: number) => new Date(today.getTime() + n * 86400000);
  return [
    { id: "s1", confirmation: "MRC-AX92K", roomName: "The Crest Penthouse", guestName: "Alexandra Whitmore",
      email: "a.whitmore@stay.co", phone: "+1 415 555 0142",
      checkIn: iso(plus(0)), checkOut: iso(plus(4)), guests: 3, nights: 4, total: 4390,
      paymentMethod: "online", status: "CHECKED_IN", createdAt: new Date().toISOString() },
    { id: "s2", confirmation: "MRC-BB104", roomName: "Copper Executive", guestName: "Daniel Okafor",
      email: "okaforrichard76@gmail.com", phone: "+234 905 940 5621",
      checkIn: iso(plus(2)), checkOut: iso(plus(5)), guests: 2, nights: 3, total: 1075,
      paymentMethod: "online", status: "CONFIRMED", createdAt: new Date().toISOString() },
    { id: "s3", confirmation: "MRC-CM883", roomName: "Cedar Deluxe", guestName: "Priya Narayanan",
      email: "priya@narayanan.design", phone: "+44 20 7946 0018",
      checkIn: iso(plus(1)), checkOut: iso(plus(3)), guests: 2, nights: 2, total: 403,
      paymentMethod: "hotel", status: "PENDING_HOTEL_PAYMENT", createdAt: new Date().toISOString() },
    { id: "s4", confirmation: "MRC-DD422", roomName: "Conundrum Executive", guestName: "Marcus Bellweather",
      email: "m.bellweather@llc.com", phone: "+1 212 555 0199",
      checkIn: iso(plus(-4)), checkOut: iso(plus(-1)), guests: 2, nights: 3, total: 1512,
      paymentMethod: "online", status: "COMPLETED", createdAt: new Date().toISOString() },
    { id: "s5", confirmation: "MRC-EE017", roomName: "Birch Deluxe", guestName: "Julia Fernandez",
      email: "julia.f@mail.com", phone: "+34 611 558 822",
      checkIn: iso(plus(5)), checkOut: iso(plus(8)), guests: 1, nights: 3, total: 706,
      paymentMethod: "hotel", status: "CONFIRMED", createdAt: new Date().toISOString() },
    { id: "s6", confirmation: "MRC-FF998", roomName: "Sundance Penthouse", guestName: "Henrik Sorensen",
      email: "henrik@sorensen.dk", phone: "+45 33 555 120",
      checkIn: iso(plus(-2)), checkOut: iso(plus(-1)), guests: 2, nights: 1, total: 1030,
      paymentMethod: "hotel", status: "CANCELLED", createdAt: new Date().toISOString() },
  ];
}
