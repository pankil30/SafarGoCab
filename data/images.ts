import { site } from "@/config/site";

/**
 * Every photo used on the site, in one place.
 * Source: Unsplash (free to use under the Unsplash License, no attribution required).
 * To replace a photo, change its `id` (the part after images.unsplash.com/), or set
 * `localImages: true` in config/site.ts and drop your own file at /public/images/<key>.jpg
 */
export const photos = {
  // Hero carousel
  heroGhat: { id: "photo-1791217772860-1be726ffa335", alt: "White MPV on a winding ghat road through green hills" },
  heroAirport: { id: "photo-1530521954074-e64f6810b32d", alt: "Traveller with luggage watching a plane at the airport" },
  heroHighway: { id: "photo-1750715832086-b0b15d8f4e7b", alt: "Car on a highway with the city skyline ahead" },

  // Fleet
  carMini: { id: "photo-1787335672436-30b6a7cab01c", alt: "Maruti Suzuki Swift hatchback" },
  carSedan: { id: "photo-1629005559359-127329f396ce", alt: "Sedan car on the road" },
  carSuv: { id: "photo-1791217772832-3a6fc787c38d", alt: "White Ertiga MPV on a mountain road" },
  carInnova: { id: "photo-1748215210939-ad8b6c8c086d", alt: "White Toyota Innova parked on a street" },
  carCrysta: { id: "photo-1748215210950-536c6621629a", alt: "White Toyota Innova Crysta on a city street" },
  carTraveller: { id: "photo-1758292109543-a5c7f0c4cb9b", alt: "White tempo traveller van" },
  carLuxury: { id: "photo-1773063250524-38ac5eebd3c5", alt: "Silver luxury sedan" },

  // Cities
  cityAhmedabad: { id: "photo-1704730827544-ad473ecae95d", alt: "Atal Bridge on the Sabarmati Riverfront, Ahmedabad" },
  citySurat: { id: "photo-1668236305915-09785d2e73de", alt: "Tapi riverfront, Surat" },
  cityVadodara: { id: "photo-1748420138232-b036c4e21e1a", alt: "Laxmi Vilas Palace, Vadodara" },
  cityRajkot: { id: "photo-1692458236947-33d25789b2aa", alt: "Rajkot city view" },
  cityBhavnagar: { id: "photo-1628090943577-4dbe2b67b5c0", alt: "Heritage building in Bhavnagar" },
  cityJamnagar: { id: "photo-1715952496924-572424929b7b", alt: "Seafront near Jamnagar" },
  cityBhuj: { id: "photo-1628265512314-a9464859fe0c", alt: "Camel on the white Rann of Kutch near Bhuj" },
  cityMumbai: { id: "photo-1595658658481-d53d3f999875", alt: "Gateway of India and the Taj hotel, Mumbai" },

  // Other pages
  airport: { id: "photo-1547312667-da746e5a78c7", alt: "Planes at the airport" },
  station: { id: "photo-1589554723565-e4f55c0f10f9", alt: "Railway station" },
  road: { id: "photo-1596829568009-bc436aac1b63", alt: "Open road between green fields" },
  family: { id: "photo-1731202892400-0faa02bc67f0", alt: "Family standing in front of their car" },
  city: { id: "photo-1750715832088-548078a11da3", alt: "Cars on a highway near a city" },
  driver: { id: "photo-1443479788958-11faa35a5578", alt: "Driver at the wheel" },
} as const;

export type PhotoKey = keyof typeof photos;

export function img(key: PhotoKey, width = 1200) {
  if (site.localImages) return `/images/${key}.jpg`;
  return `https://images.unsplash.com/${photos[key].id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const alt = (key: PhotoKey) => photos[key].alt;
