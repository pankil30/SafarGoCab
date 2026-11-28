// ─────────────────────────────────────────────────────────────
//  Business details — edit this one file to rebrand the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "SafarGo Cab",
  shortName: "SafarGo",
  company: "SafarGo Travel Services Pvt. Ltd.",
  tagline: "Hire a cab for Local Taxi and Outstation Trip",
  description:
    "Book one-way, round-trip, local, airport and railway station taxis across India. Clean AC cabs, verified drivers and 24x7 customer support.",
  about:
    "SafarGo Cab is a complete car rental solution for local, outstation and holiday tours. With a wide network of verified driver-partners, we help families, travellers and businesses reach their destination safely, on time and at a fair price.",
  url: "https://www.example.com",

  // Phone numbers: international format, no "+" or spaces
  phone: "919999999999",
  phoneDisplay: "+91 99999 99999",
  whatsapp: "919999999999",
  email: "info@example.com",
  corporateEmail: "corporate@example.com",
  address: "Surat, Gujarat, India",

  // Top offer strip
  offer: "Get a discount of up to 25% on taxi services",

  // Numbers shown on the site — keep them true for your business
  stats: { cities: "900+", villages: "5,000+", routes: "1,20,000+" },

  // Leave "" to hide
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    x: "https://x.com/",
  },
  apps: {
    rider: "", // Google Play link of the customer app
    driver: "",
    vendor: "",
  },
  agentPortal: "", // link to your agent login / sign-up portal

  // After running `npm run images` (downloads every photo into /public/images),
  // set this to true to serve the photos from your own server.
  localImages: false,
} as const;

export const telLink = `tel:+${site.phone}`;

export function whatsappLink(message = "Hi, I want to book a cab.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
