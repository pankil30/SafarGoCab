import { site } from "@/config/site";
import type { PhotoKey } from "./images";

/* ───────── Home: 3 feature blocks ───────── */
export const features = [
  { icon: "headset", title: "24/7 Customer Support", text: "A dedicated support team is available round the clock on call and WhatsApp for every booking and trip." },
  { icon: "shield", title: "Your Safety First", text: "Share your travel route with loved ones and reach emergency services from your ride whenever you need." },
  { icon: "badge", title: "Top Rated Driver-Partners", text: "All our driver-partners are background verified and trained to give you a safe, professional ride." },
] as const;

/* ───────── Home: "Affordable & On-Time Cabs" 9-grid ───────── */
export const whyGrid = [
  { icon: "repeat", title: "Roundtrip Cabs", text: "Same car and driver for your whole outstation trip." },
  { icon: "clock", title: "On-time Cabs", text: "Cabs reach your pickup point before time." },
  { icon: "wallet", title: "Cashless Rides", text: "Pay by UPI, card, net banking or wallet." },
  { icon: "arrow", title: "Oneway Drops", text: "Pay only one side — no return fare." },
  { icon: "calendar", title: "Advance Bookings", text: "Book days or weeks ahead and relax." },
  { icon: "shield", title: "Safe Rides", text: "Verified drivers and GPS-tracked cabs." },
  { icon: "timer", title: "Local Rentals", text: "Hourly packages for city travel." },
  { icon: "zero", title: "Zero-Cancellation", text: "Your confirmed booking is never cancelled." },
  { icon: "map", title: "Relaxed Rides", text: "Clean AC cars and comfortable seats." },
] as const;

/* ───────── Services (footer + service pages) ───────── */
export type Service = {
  slug: string;
  title: string;
  short: string;
  photo: PhotoKey;
  intro: string[];
  points: string[];
  trip: "oneway" | "roundtrip" | "local" | "airport";
};

export const services: Service[] = [
  {
    slug: "round-trip", title: "Round Trip (Outstation) Cabs", short: "Same car and chauffeur for your entire trip.", photo: "heroGhat", trip: "roundtrip",
    intro: [
      "A memorable trip depends on good company. Our chauffeurs are more than drivers — they know the routes, the best food stops and the local sights along the way.",
      "Round trip cabs are our most popular service. Travel intercity or on a tourist circuit with transparent billing and an easy cancellation policy.",
    ],
    points: ["Same driver for the whole trip", "Unlimited stops and sightseeing", "Transparent billing", "Easy cancellation with full refund"],
  },
  {
    slug: "oneway-drops", title: "Oneway Drops", short: "Pay only for one side of your journey.", photo: "heroHighway", trip: "oneway",
    intro: [
      "Going to another city and not coming back the same day? With one-way drops you pay only for the distance from pickup to drop — never for the empty return.",
      "Ideal for airport runs to another city, relocation, college drops and business travel.",
    ],
    points: ["No return fare", "Doorstep pickup and drop", "Fare confirmed on WhatsApp before the trip", "Available on hundreds of routes"],
  },
  {
    slug: "local-rentals", title: "Local Rentals", short: "Keep a cab with you for the day.", photo: "city", trip: "local",
    intro: [
      "Book a cab by the hour for shopping, meetings, hospital visits, weddings or a city tour. The car waits for you between stops.",
    ],
    points: ["4 hrs / 40 km, 8 hrs / 80 km and 12 hrs / 120 km packages", "Car waits between stops", "Extend hours as you need", "Great for events and functions"],
  },
  {
    slug: "railway-station", title: "Railway Station Transfer", short: "Pickups and drops at every major station.", photo: "station", trip: "oneway",
    intro: [
      "Arriving by train late at night or early morning? Your cab will be waiting at the station. Need a drop? We get you there with time to spare.",
    ],
    points: ["Pickup at the station gate", "Help with luggage", "Fare confirmed on WhatsApp", "Available 24 hours"],
  },
  {
    slug: "airport-transfer", title: "Airport Transfer", short: "On-time airport pickups and drops.", photo: "heroAirport", trip: "airport",
    intro: [
      "Never miss a flight. Our drivers reach early for drops and track your flight for pickups, so the car is ready when you land.",
    ],
    points: ["Flight tracking for pickups", "Free waiting at arrivals", "No surge pricing", "Late-night and early-morning availability"],
  },
  {
    slug: "hourly-package", title: "Hourly Package", short: "Flexible hours for errands and events.", photo: "family", trip: "local",
    intro: [
      "Need a car for a few hours without planning every stop? Choose an hourly package and add more time on the go.",
    ],
    points: ["Packages from 4 hours", "Add extra hours anytime", "Mini to Tempo Traveller", "No hidden charges"],
  },
  {
    slug: "outstation-travel", title: "Outstation Taxi", short: "Comfortable highway rides to 900+ cities.", photo: "road", trip: "roundtrip",
    intro: [
      `From weekend getaways to long road trips, travel outstation to ${site.stats.cities} cities and ${site.stats.villages} villages in well-maintained AC cabs with experienced highway drivers.`,
    ],
    points: ["Experienced highway drivers", "Hatchback to Tempo Traveller", "Night travel available", "GPS-tracked rides"],
  },
];

export const corporateLink = { slug: "corporate-cab-rental", title: "Corporate Cab Rental" };

export const footerServices = [
  ...services.slice(0, 3).map((s) => ({ href: `/${s.slug}`, label: s.title })),
  { href: `/${corporateLink.slug}`, label: corporateLink.title },
  ...services.slice(3).map((s) => ({ href: `/${s.slug}`, label: s.title })),
];

/* ───────── FAQ (home) ───────── */
export const homeFaqs = [
  { q: "How do I book a cab?", a: `Book on our website by entering your pickup and drop location, choosing a vehicle and sending the request on WhatsApp. You can also call or WhatsApp us on ${site.phoneDisplay}.` },
  { q: "What types of vehicles are available?", a: "Hatchbacks, sedans, SUVs, luxury cars, Toyota Innova, Innova Crysta and Tempo Travellers." },
  { q: "Are your drivers licensed and experienced?", a: "Yes. All drivers are fully licensed, have at least 3 years of experience and are verified and trained before joining." },
  { q: "How do you ensure my safety?", a: "Regular vehicle maintenance, GPS tracking, driver background checks and 24/7 support on every ride." },
  { q: "How can I pay for my ride?", a: "Pay by cash, UPI, credit/debit card or mobile wallet — at the time of booking or at the end of the ride." },
  { q: "Can I cancel or modify my booking?", a: `Yes, up to a set time before pickup. See our cancellation policy or call/WhatsApp ${site.phoneDisplay}.` },
  { q: "How do I share a complaint or suggestion?", a: "Reach us through the website, WhatsApp or our customer care number. We reply quickly." },
];

/* ───────── Press / media (add real coverage; section hides when empty) ───────── */
export const press: { outlet: string; title: string; url: string }[] = [
  // { outlet: "Newspaper name", title: "Headline of the article", url: "https://..." },
];

/* ───────── Agent page ───────── */
export const agentAudience = [
  "IRCTC Agent", "Tour & Travel Agency", "Flight Booking Service", "Independent Travel Agent",
  "Freelancer in the travel industry", "Hotel Owner / Manager", "Bus Ticket Agent",
];

/* ───────── Apps ───────── */
export const apps = {
  rider: {
    title: "Rider App", lead: "Your ride-hailing companion for daily commutes, sightseeing and nights out.",
    features: [
      ["Easy and Quick Booking", "Enter pickup and drop, choose a vehicle and confirm in seconds."],
      ["Reliable and Professional Drivers", "Every driver goes through a strict screening process."],
      ["Clear Fares", "Fare is confirmed with you on WhatsApp before the ride — no hidden charges."],
      ["Multiple Vehicle Options", "From hatchbacks to Tempo Travellers."],
      ["Live Ride Tracking", "Track your driver's location and arrival time in real time."],
    ],
  },
  driver: {
    title: "Driver App", lead: "Drive with us and earn more with regular local and outstation trips.",
    features: [
      ["Regular Trip Requests", "Get local, airport and outstation bookings near you."],
      ["Timely Payments", "Transparent earnings and quick settlements."],
      ["Navigation Built-in", "Turn-by-turn directions to pickup and drop."],
      ["24/7 Driver Support", "Help whenever you need it on the road."],
    ],
  },
  vendor: {
    title: "Vendor App", lead: "Attach your fleet and manage bookings, drivers and payments in one place.",
    features: [
      ["More Bookings for Your Fleet", "Receive trips from customers across India."],
      ["Manage Cars and Drivers", "Assign drivers and track trips easily."],
      ["Clear Payouts", "Trip-wise statements and regular payments."],
      ["Dedicated Vendor Support", "A partner team to help your business grow."],
    ],
  },
} as const;

/* ───────── Offers ───────── */
export const offers = [
  { title: "Up to 25% off on taxi services", text: "On selected one-way and outstation routes. Ask for the latest fare on WhatsApp." },
  { title: "Advance booking benefit", text: "Book 3 days or more in advance for the best fares on outstation trips." },
  { title: "Corporate rates", text: "Special monthly pricing for companies with regular travel." },
];

/* ───────── Policies ───────── */
export const policies: Record<string, { title: string; body: string[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    body: [
      `${site.company} collects only the details needed to arrange your ride: name, mobile number, pickup and drop locations and travel dates.`,
      "We use these details to confirm bookings, share driver details and send trip updates. We never sell your personal data.",
      "Messages sent through WhatsApp are also covered by WhatsApp's own privacy policy.",
      `To update or delete your data, email ${site.email}.`,
    ],
  },
  "cancellation-policy": {
    title: "Cancellation Policy",
    body: [
      "Bookings cancelled more than 6 hours before pickup are cancelled free of charge.",
      "Cancellations within 6 hours of pickup may be charged up to 25% of the fare or the advance paid, whichever is lower.",
      "If the driver has reached the pickup point, a cancellation fee may apply.",
      "If we are unable to provide a cab, any advance paid is refunded in full.",
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    body: [
      "Eligible refunds are processed within 5–7 working days to the original payment method.",
      "Cash payments are refunded by UPI or bank transfer.",
      `For refund queries, contact ${site.email} or ${site.phoneDisplay}.`,
    ],
  },
  "terms-condition": {
    title: "Terms & Conditions",
    body: [
      "Fares are confirmed by our team before the trip. Tolls, parking, state taxes and permits are extra unless stated.",
      "GST at 5% is applicable on the fare.",
      "Night charges may apply for driving between 10 PM and 6 AM.",
      "Passengers are responsible for their belongings. Smoking and alcohol are not allowed in the cab.",
      "Extra km and hours beyond the agreed trip are charged as confirmed with you on WhatsApp.",
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    body: [
      "Distances and travel times on this website are approximate and may change with traffic, route and season.",
      "Car models shown are examples. A similar car of the same category may be provided.",
    ],
  },
};

/* ───────── City pages: "Best cab services by need" ───────── */
export const needs = [
  { title: "Budget", text: "Well-kept hatchbacks and sedans at affordable fares for everyday travel." },
  { title: "Luxury", text: "Premium sedans and Innova Crysta with professional chauffeurs." },
  { title: "Safety", text: "Verified drivers, GPS-tracked cabs and trip sharing with your family." },
  { title: "Eco-friendly", text: "Well-maintained, fuel-efficient cars and CNG options in many cities." },
  { title: "24/7 availability", text: "Early-morning flights or late-night trains — we are always on." },
];

/* ───────── City pages: "Car rental with driver" ───────── */
export const rentalPerks = [
  { title: "Wide range of vehicles", text: "Hatchbacks, sedans, SUVs, Innova, Crysta and Tempo Travellers." },
  { title: "Convenient booking", text: "Book on the website, app, WhatsApp or a quick call." },
  { title: "Professional drivers", text: "Trained, courteous drivers who know the local roads." },
  { title: "Affordable rates", text: "Honest fares, confirmed with you on WhatsApp before the ride." },
  { title: "24/7 support", text: "Our team is with you through the whole journey." },
  { title: "Clean & sanitized cabs", text: "Every car is cleaned before each trip." },
];

/* ───────── Why choose us (route & city pages) ───────── */
export const whyChoose = [
  "Years of experience in local and outstation travel",
  "Transparent billing — no hidden charges",
  "Clean, safe and well-maintained cabs",
  "Trained and verified drivers",
  "Wide range of vehicles for every group size",
  "Pay by cash, cards, UPI or mobile wallets",
];

/* ───────── App download steps ───────── */
export const appSteps = [
  "Install the app from the Google Play Store.",
  "Sign up with your mobile number and name.",
  "Enter your pickup and drop locations.",
  "Choose one-way or round trip, then the date and time.",
  "Select your car and confirm — the driver shares the fare on WhatsApp.",
];
