// Approximate road distances in km. Update to match your own trip data.
// The first 6 origins appear in the "Routes" menu; all appear on /most-popular-routes.
const raw: Record<string, [string, number][]> = {
  Ahmedabad: [
    ["Surat", 265], ["Vadodara", 110], ["Rajkot", 215], ["Udaipur", 260], ["Bharuch", 185],
    ["Mumbai", 530], ["Bhavnagar", 170], ["Jamnagar", 300], ["Dwarka", 440], ["Somnath", 410],
    ["Statue of Unity", 200], ["Bhuj", 335], ["Gandhidham", 300], ["Mount Abu", 225],
  ],
  Surat: [
    ["Mumbai", 285], ["Ahmedabad", 265], ["Vadodara", 155], ["Pune", 420], ["Rajkot", 410],
    ["Thane", 265], ["Mount Abu", 490], ["Bhavnagar", 350], ["Udaipur", 520], ["Saputara", 165],
    ["Shirdi", 315],
  ],
  Vadodara: [
    ["Mumbai", 410], ["Ahmedabad", 110], ["Rajkot", 260], ["Bharuch", 75], ["Surat", 155],
    ["Mount Abu", 335], ["Nathdwara", 340], ["Bhuj", 420], ["Bhavnagar", 210], ["Statue of Unity", 90],
    ["Udaipur", 360], ["Pune", 560], ["Indore", 340],
  ],
  Rajkot: [
    ["Ahmedabad", 215], ["Vadodara", 260], ["Surat", 410], ["Jamnagar", 90], ["Mumbai", 690],
    ["Dwarka", 225], ["Somnath", 190], ["Junagadh", 100],
  ],
  Bhavnagar: [
    ["Ahmedabad", 170], ["Vadodara", 210], ["Mumbai", 620], ["Surat", 350], ["Palitana", 55], ["Somnath", 260],
  ],
  Mumbai: [
    ["Surat", 285], ["Valsad", 195], ["Bharuch", 360], ["Vadodara", 410], ["Ahmedabad", 530],
    ["Vapi", 175], ["Mahabaleshwar", 260], ["Shirdi", 245], ["Lonavala", 85], ["Nashik", 170],
    ["Pune", 150], ["Goa", 590], ["Alibaug", 95],
  ],
  Jamnagar: [["Dwarka", 135], ["Rajkot", 90], ["Ahmedabad", 300], ["Somnath", 240]],
  Bhuj: [["Ahmedabad", 335], ["Rajkot", 230], ["Gandhidham", 60]],
  Pune: [["Mumbai", 150], ["Shirdi", 185], ["Nashik", 210], ["Mahabaleshwar", 120]],
  Nashik: [["Mumbai", 170], ["Shirdi", 90], ["Pune", 210]],
  Anand: [["Ahmedabad", 75], ["Vadodara", 40]],
  Gandhinagar: [["Ahmedabad", 30], ["Udaipur", 250]],
};

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type CabRoute = { slug: string; from: string; to: string; km: number; hours: string };

function travelTime(km: number) {
  const lo = Math.max(1, Math.round(km / 65));
  const hi = Math.max(lo + 1, Math.round(km / 52));
  return `${lo}–${hi} hours`;
}

export const routes: CabRoute[] = Object.entries(raw).flatMap(([from, list]) =>
  list.map(([to, km]) => ({
    slug: `${slugify(from)}-to-${slugify(to)}-cab-service`,
    from, to, km, hours: travelTime(km),
  }))
);

export const originCities = Object.keys(raw);
export const menuCities = originCities.slice(0, 6);
export const routesFrom = (city: string) => routes.filter((r) => r.from === city);
export const getRoute = (slug: string) => routes.find((r) => r.slug === slug);
