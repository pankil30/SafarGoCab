import type { PhotoKey } from "./images";

// No prices anywhere on the site — the fare is fixed by the driver/team on WhatsApp.
export type Car = {
  id: string;
  name: string;        // category shown on cards (MINI, SEDAN, SUV…)
  model: string;
  capacity: string;    // seats + driver
  idealFor: string;
  photo: PhotoKey;
  blurb: string;
  homeCard?: boolean;  // shown in the fleet section (home, route and city pages)
};

export const cars: Car[] = [
  {
    id: "mini", name: "Mini", model: "Hyundai i10, Swift or similar", capacity: "4+1", idealFor: "Budget travellers",
    photo: "carMini", homeCard: true,
    blurb: "Mini is the most economical way to get a ride with AC — a comfortable hatchback for short trips.",
  },
  {
    id: "sedan", name: "Sedan", model: "Toyota Etios, Dzire or similar", capacity: "4+1", idealFor: "Small families",
    photo: "carSedan", homeCard: true,
    blurb: "Sedan is an AC car for friends, family, weekend getaways or longer vacations.",
  },
  {
    id: "suv", name: "SUV", model: "Toyota Innova, Ertiga or similar", capacity: "6+1 / 7+1", idealFor: "Big families",
    photo: "carSuv", homeCard: true,
    blurb: "SUV gives you extra space with AC for long and short drives with family and luggage.",
  },
  { id: "innova", name: "Innova", model: "Toyota Innova", capacity: "7+1", idealFor: "Large groups", photo: "carInnova", blurb: "" },
  { id: "crysta", name: "Innova Crysta", model: "Toyota Innova Crysta", capacity: "7+1", idealFor: "Premium large families", photo: "carCrysta", blurb: "" },
  { id: "luxury", name: "Luxury", model: "Honda City or similar", capacity: "4+1", idealFor: "Business travel", photo: "carLuxury", blurb: "" },
  { id: "traveller", name: "Tempo Traveller", model: "Force Tempo Traveller", capacity: "12 / 14 / 17", idealFor: "Group travel", photo: "carTraveller", blurb: "" },
];

export const homeCars = cars.filter((c) => c.homeCard);
