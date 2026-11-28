import type { PhotoKey } from "./images";
import { slugify } from "./routes";

export type Place = { name: string; km?: number; text: string };
export type City = {
  name: string;
  state: string;
  slug: string; // page URL: /cab-service-in-<slug>
  about?: string;
  places?: Place[];
  photo?: PhotoKey;
};

type Row = [name: string, state: string, about?: string, places?: Place[], photo?: PhotoKey];

const rows: Row[] = [
  ["Ahmedabad", "Gujarat",
    "Ahmedabad, on the banks of the Sabarmati, is Gujarat's largest city and India's first UNESCO World Heritage City, known for its old pols, step-wells, textile history and street food.",
    [
      { name: "Sabarmati Ashram", km: 6, text: "Mahatma Gandhi's home from 1917 to 1930, now a museum." },
      { name: "Sabarmati Riverfront & Atal Bridge", km: 3, text: "Promenade, gardens and the striking foot-over bridge." },
      { name: "Adalaj Stepwell", km: 19, text: "Intricately carved five-storey stepwell from 1499." },
      { name: "Kankaria Lake", km: 5, text: "Lakefront with zoo, toy train and evening food stalls." },
      { name: "Akshardham, Gandhinagar", km: 28, text: "Grand temple complex with exhibitions and light show." },
    ], "cityAhmedabad"],
  ["Vadodara", "Gujarat",
    "Vadodara, the cultural capital of Gujarat, is home to the grand Laxmi Vilas Palace, the Maharaja Sayajirao University and a lively Navratri tradition.",
    [
      { name: "Laxmi Vilas Palace", km: 2, text: "One of the largest private residences ever built." },
      { name: "Sayaji Baug & Museum", km: 3, text: "Huge garden with museum, planetarium and zoo." },
      { name: "Champaner-Pavagadh", km: 48, text: "UNESCO archaeological park and hill temple." },
      { name: "Statue of Unity", km: 90, text: "The world's tallest statue at Kevadia." },
    ], "cityVadodara"],
  ["Surat", "Gujarat",
    "Surat sits on the Tapi river and is famous for diamonds, textiles and food — from locho and khaman to ponk in winter — with Dumas Beach and the riverfront close by.",
    [
      { name: "Dumas Beach", km: 21, text: "Black-sand beach known for sunsets and street food." },
      { name: "Bardoli & Swaraj Ashram", km: 35, text: "Historic site of the Bardoli Satyagraha." },
      { name: "Tithal Beach", km: 93, text: "Calm beach near Valsad with a Swaminarayan temple." },
      { name: "Vansda National Park", km: 120, text: "Dense forest with wildlife and safaris." },
      { name: "Saputara", km: 156, text: "Hill station in the Western Ghats with a lake and tribal museum." },
    ], "citySurat"],
  ["Rajkot", "Gujarat",
    "Rajkot is the heart of Saurashtra, known for Kaba Gandhi no Delo, Watson Museum, its jewellery and engineering industries and easy access to Dwarka, Somnath and Gir.",
    [
      { name: "Kaba Gandhi no Delo", km: 1, text: "Gandhiji's childhood home, now a museum." },
      { name: "Watson Museum", km: 2, text: "Colonial-era museum of Saurashtra history." },
      { name: "Aji Dam", km: 8, text: "Popular picnic spot with a garden and zoo." },
      { name: "Junagadh & Girnar", km: 100, text: "Fort, ropeway and the Girnar temples." },
    ], "cityRajkot"],
  ["Dwarka", "Gujarat",
    "Dwarka is one of the Char Dham pilgrimage sites, home to the Dwarkadhish Temple on the Arabian Sea coast.",
    [
      { name: "Dwarkadhish Temple", km: 0, text: "Ancient temple dedicated to Lord Krishna." },
      { name: "Bet Dwarka", km: 30, text: "Island temple reached by the Sudarshan Setu." },
      { name: "Nageshwar Jyotirlinga", km: 17, text: "One of the 12 Jyotirlingas." },
      { name: "Shivrajpur Beach", km: 12, text: "Blue Flag certified beach." },
    ]],
  ["Somnath", "Gujarat",
    "Somnath is home to the first of the 12 Jyotirlingas, set beside the sea at Prabhas Patan.",
    [
      { name: "Somnath Temple", km: 0, text: "The first Jyotirlinga with a nightly light show." },
      { name: "Triveni Sangam", km: 1, text: "Meeting point of three rivers." },
      { name: "Gir National Park", km: 45, text: "The only home of the Asiatic lion." },
      { name: "Diu", km: 85, text: "Beaches, fort and Portuguese churches." },
    ]],
  ["Statue of Unity", "Gujarat",
    "The Statue of Unity at Kevadia is the world's tallest statue, surrounded by the Sardar Sarovar Dam, Valley of Flowers and Jungle Safari.",
    [
      { name: "Viewing Gallery", km: 0, text: "Views of the dam and Satpura ranges from 153 m." },
      { name: "Sardar Sarovar Dam", km: 3, text: "One of India's largest dams." },
      { name: "Jungle Safari", km: 4, text: "Zoological park with exotic birds and animals." },
    ]],
  ["Gandhinagar", "Gujarat",
    "Gandhinagar, Gujarat's green capital, is known for Akshardham temple, Indroda Nature Park and GIFT City.",
    [
      { name: "Akshardham", km: 3, text: "Temple complex with exhibitions and a water show." },
      { name: "Adalaj Stepwell", km: 9, text: "Famous carved stepwell." },
      { name: "GIFT City", km: 12, text: "India's first international financial tech city." },
    ]],
  ["Jamnagar", "Gujarat",
    "Jamnagar, the Jewel of Kathiawar, is known for Lakhota Lake, Bala Hanuman Temple, bandhani textiles and the Marine National Park.",
    [
      { name: "Lakhota Lake & Palace", km: 1, text: "Lake with a palace museum in the middle." },
      { name: "Bala Hanuman Temple", km: 1, text: "Known for non-stop chanting since 1964." },
      { name: "Marine National Park", km: 60, text: "Coral reefs at Narara and Pirotan." },
      { name: "Dwarka", km: 135, text: "Dwarkadhish Temple and Bet Dwarka." },
    ], "cityJamnagar"],
  ["Bhuj", "Gujarat",
    "Bhuj is the gateway to Kutch and the White Rann, with palaces, crafts villages and the Rann Utsav every winter.",
    [
      { name: "Aina Mahal & Prag Mahal", km: 1, text: "Royal palaces in the old city." },
      { name: "White Rann (Dhordo)", km: 80, text: "Endless salt desert and the Rann Utsav." },
      { name: "Kalo Dungar", km: 95, text: "Highest point in Kutch with views of the Rann." },
      { name: "Mandvi Beach", km: 60, text: "Beach, ship-building yard and Vijay Vilas Palace." },
    ], "cityBhuj"],
  ["Bhavnagar", "Gujarat",
    "Bhavnagar is a coastal city known for Takhteshwar Temple, Gaurishankar Lake and as the base for Palitana's Jain temples.",
    [
      { name: "Takhteshwar Temple", km: 2, text: "Hilltop temple with views of the city and sea." },
      { name: "Gaurishankar Lake", km: 4, text: "Lake and park popular in the evenings." },
      { name: "Palitana", km: 55, text: "Over 800 Jain temples on Shatrunjaya hill." },
      { name: "Velavadar Blackbuck Park", km: 42, text: "Grassland home to blackbuck antelopes." },
    ], "cityBhavnagar"],
  ["Ankleshwar", "Gujarat"], ["Bharuch", "Gujarat"], ["Vapi", "Gujarat"], ["Valsad", "Gujarat"],
  ["Daman", "Daman & Diu"], ["Navsari", "Gujarat"], ["Silvassa", "Dadra & Nagar Haveli"],
  ["Sasan Gir", "Gujarat"],
  ["Udaipur", "Rajasthan",
    "Udaipur, the City of Lakes, is known for its palaces on Lake Pichola, Fateh Sagar and the old city's ghats.",
    [
      { name: "City Palace", km: 1, text: "Palace complex overlooking Lake Pichola." },
      { name: "Lake Pichola", km: 1, text: "Boat rides past Jag Mandir and the Lake Palace." },
      { name: "Fateh Sagar Lake", km: 4, text: "Lakeside promenade and Nehru Garden." },
      { name: "Nathdwara", km: 48, text: "Shrinathji temple." },
    ]],
  ["Morbi", "Gujarat"], ["Junagadh", "Gujarat",
    "Junagadh lies at the foot of Mount Girnar, with Uparkot Fort, the Girnar ropeway and Sakkarbaug Zoo.",
    [
      { name: "Girnar Ropeway", km: 5, text: "Asia's longest temple ropeway." },
      { name: "Uparkot Fort", km: 2, text: "Ancient fort with stepwells and caves." },
      { name: "Sasan Gir", km: 60, text: "Lion safari in Gir National Park." },
    ]],
  ["Anand", "Gujarat"], ["Porbandar", "Gujarat"], ["Palitana", "Gujarat"], ["Shankheshwar", "Gujarat"],
  ["Gandhidham", "Gujarat"], ["Mount Abu", "Rajasthan",
    "Mount Abu is Rajasthan's only hill station, known for Nakki Lake, the Dilwara Jain temples and Guru Shikhar.",
    [
      { name: "Nakki Lake", km: 0, text: "Boating and sunset point walks." },
      { name: "Dilwara Temples", km: 3, text: "Marble Jain temples from the 11th–13th centuries." },
      { name: "Guru Shikhar", km: 15, text: "Highest peak of the Aravallis." },
    ]],
  ["Nathdwara", "Rajasthan"], ["Saputara", "Gujarat"],
  ["Mumbai", "Maharashtra",
    "Mumbai, the capital of Maharashtra, is India's financial centre and home to Bollywood, the Gateway of India and Marine Drive.",
    [
      { name: "Gateway of India", text: "Arch monument on the waterfront, built in 1924." },
      { name: "Marine Drive", text: "Seaside promenade known as the Queen's Necklace." },
      { name: "Chhatrapati Shivaji Terminus", text: "UNESCO-listed Victorian Gothic railway station." },
      { name: "Juhu Beach", text: "Popular beach for sunsets and street food." },
      { name: "Elephanta Caves", text: "UNESCO rock-cut cave temples, by ferry." },
      { name: "Sanjay Gandhi National Park", text: "Forest and Kanheri Caves inside the city." },
    ], "cityMumbai"],
  ["Thane", "Maharashtra"],
  ["Pune", "Maharashtra",
    "Pune is a historic Maratha city and education hub, known for Shaniwar Wada, Sinhagad Fort and pleasant weather.",
    [
      { name: "Shaniwar Wada", text: "18th-century Peshwa fortification." },
      { name: "Sinhagad Fort", km: 35, text: "Hill fort with trekking trails." },
      { name: "Aga Khan Palace", text: "Historic palace and Gandhi memorial." },
    ]],
  ["Nashik", "Maharashtra",
    "Nashik is a pilgrimage city on the Godavari and India's wine capital, close to Trimbakeshwar and Shirdi.",
    [
      { name: "Trimbakeshwar", km: 28, text: "Jyotirlinga temple at the source of the Godavari." },
      { name: "Sula Vineyards", km: 15, text: "Vineyard tours and tasting." },
      { name: "Shirdi", km: 90, text: "Sai Baba Samadhi Mandir." },
    ]],
  ["Shirdi", "Maharashtra",
    "Shirdi is the home of Sai Baba and one of India's most visited pilgrimage towns.",
    [
      { name: "Sai Baba Samadhi Mandir", km: 0, text: "Main shrine of Shri Sai Baba." },
      { name: "Shani Shingnapur", km: 70, text: "Famous Shani temple village." },
    ]],
  ["Lonavala", "Maharashtra"], ["Mahabaleshwar", "Maharashtra"], ["Alibaug", "Maharashtra"],
  ["Goa", "Goa"], ["Indore", "Madhya Pradesh"], ["Ujjain", "Madhya Pradesh"],
  ["Bangalore", "Karnataka"], ["Hubli Dharwad", "Karnataka"], ["Kalaburagi", "Karnataka"], ["Mangalore", "Karnataka"],
  ["Ahmednagar", "Maharashtra"], ["Akola", "Maharashtra"], ["Amravati", "Maharashtra"], ["Aurangabad", "Maharashtra"],
  ["Beed", "Maharashtra"], ["Bhandara", "Maharashtra"], ["Buldhana", "Maharashtra"], ["Chandrapur", "Maharashtra"],
  ["Dhule", "Maharashtra"], ["Gadchiroli", "Maharashtra"], ["Gondia", "Maharashtra"], ["Hingoli", "Maharashtra"],
  ["Jalgaon", "Maharashtra"], ["Jalna", "Maharashtra"], ["Kolhapur", "Maharashtra"], ["Latur", "Maharashtra"],
];

export const cities: City[] = rows.map(([name, state, about, places, photo]) => ({
  name, state, about, places, photo, slug: slugify(name),
}));

export const cityPath = (name: string) => `/cab-service-in-${slugify(name)}`;
export const getCityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
export const getCity = (name: string) => cities.find((c) => c.name === name);

/** "Explore Rentals in" carousel on the home page */
export const exploreCities = ["Ahmedabad", "Bhavnagar", "Bhuj", "Jamnagar", "Mumbai", "Rajkot", "Surat", "Vadodara"]
  .map((n) => getCity(n)!)
  .filter(Boolean);

export const placeSuggestions = cities.map((c) => c.name).sort();
