export type Category = "Chef" | "Musisi" | "Bartender";

export interface Professional {
  id: number;
  name: string;
  category: Category;
  specialty: string;
  city: string;
  area: string;
  lat: number;
  lng: number;
  priceMin: number;
  priceMax: number;
  rating: number;
  reviews: number;
  experience: number; // years
  image: string;
  tags: string[];
  available: boolean;
}

// Koordinat kota-kota besar Indonesia
export const CITY_COORDS: Record<string, { lat: number; lng: number; label: string }> = {
  "jakarta selatan": { lat: -6.2607, lng: 106.8106, label: "Jakarta Selatan" },
  "jakarta pusat": { lat: -6.1745, lng: 106.8227, label: "Jakarta Pusat" },
  "jakarta barat": { lat: -6.1675, lng: 106.7637, label: "Jakarta Barat" },
  "jakarta utara": { lat: -6.1209, lng: 106.8938, label: "Jakarta Utara" },
  "jakarta timur": { lat: -6.2250, lng: 106.9004, label: "Jakarta Timur" },
  "jakarta": { lat: -6.2088, lng: 106.8456, label: "Jakarta" },
  "bandung": { lat: -6.9175, lng: 107.6191, label: "Bandung" },
  "surabaya": { lat: -7.2575, lng: 112.7521, label: "Surabaya" },
  "bali": { lat: -8.4095, lng: 115.1889, label: "Bali" },
  "denpasar": { lat: -8.6705, lng: 115.2126, label: "Denpasar" },
  "yogyakarta": { lat: -7.7971, lng: 110.3688, label: "Yogyakarta" },
  "medan": { lat: 3.5952, lng: 98.6722, label: "Medan" },
  "bekasi": { lat: -6.2383, lng: 106.9756, label: "Bekasi" },
  "tangerang": { lat: -6.1783, lng: 106.6319, label: "Tangerang" },
  "depok": { lat: -6.4025, lng: 106.7942, label: "Depok" },
  "bogor": { lat: -6.5971, lng: 106.8060, label: "Bogor" },
  "semarang": { lat: -6.9932, lng: 110.4203, label: "Semarang" },
  "makassar": { lat: -5.1477, lng: 119.4327, label: "Makassar" },
  "bsd": { lat: -6.3001, lng: 106.6538, label: "BSD City" },
};

export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function resolveLocation(input: string): { lat: number; lng: number; label: string } | null {
  const key = input.toLowerCase().trim();
  for (const [k, v] of Object.entries(CITY_COORDS)) {
    if (key.includes(k) || k.includes(key)) return v;
  }
  return null;
}

export const PROFESSIONALS: Professional[] = [
  // ── CHEF ──
  {
    id: 1,
    name: "Chef Andika Putra",
    category: "Chef",
    specialty: "Fine Dining & French Cuisine",
    city: "Jakarta Selatan",
    area: "Kebayoran Baru",
    lat: -6.2607,
    lng: 106.8106,
    priceMin: 2500000,
    priceMax: 12000000,
    rating: 4.9,
    reviews: 312,
    experience: 15,
    image: "https://images.unsplash.com/photo-1592498546551-222538011a27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjaGVmJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NzMyMzEwMjN8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Fine Dining", "French", "Modern Indonesian"],
    available: true,
  },
  {
    id: 2,
    name: "Chef Sari Dewi",
    category: "Chef",
    specialty: "Asian Fusion & Vegetarian",
    city: "Bandung",
    area: "Dago",
    lat: -6.8971,
    lng: 107.6099,
    priceMin: 1800000,
    priceMax: 7000000,
    rating: 4.8,
    reviews: 201,
    experience: 10,
    image: "https://images.unsplash.com/photo-1766232315004-25980447bb19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNoZWYlMjBjb29raW5nJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NzMyMzEwMzN8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Asian Fusion", "Vegetarian", "Halal"],
    available: true,
  },
  {
    id: 3,
    name: "Chef Budi Santoso",
    category: "Chef",
    specialty: "Masakan Nusantara & BBQ",
    city: "Surabaya",
    area: "Gubeng",
    lat: -7.2656,
    lng: 112.7509,
    priceMin: 1500000,
    priceMax: 6000000,
    rating: 4.7,
    reviews: 178,
    experience: 12,
    image: "https://images.unsplash.com/photo-1759521296013-559479e2a891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwY2hlZiUyMGNvb2tpbmclMjByZXN0YXVyYW50JTIwa2l0Y2hlbnxlbnwxfHx8fDE3NzMyMzEwMjd8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Nusantara", "BBQ", "Seafood"],
    available: true,
  },
  {
    id: 4,
    name: "Chef Ratna Kirana",
    category: "Chef",
    specialty: "Italian & Mediterranean",
    city: "Bali",
    area: "Seminyak",
    lat: -8.6938,
    lng: 115.1618,
    priceMin: 3000000,
    priceMax: 15000000,
    rating: 5.0,
    reviews: 94,
    experience: 18,
    image: "https://images.unsplash.com/photo-1689672235501-6dc1e56d454c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwY2hlZiUyMGNvb2tpbmclMjBlbGVnYW50JTIwZGlubmVyfGVufDF8fHx8MTc3MjcyMDY4NHww&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Italian", "Mediterranean", "Vegan Friendly"],
    available: false,
  },
  {
    id: 5,
    name: "Chef Hendra Wijaya",
    category: "Chef",
    specialty: "Japanese & Omakase",
    city: "Jakarta Pusat",
    area: "Menteng",
    lat: -6.1980,
    lng: 106.8348,
    priceMin: 4000000,
    priceMax: 20000000,
    rating: 4.9,
    reviews: 143,
    experience: 20,
    image: "https://images.unsplash.com/photo-1592498546551-222538011a27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjaGVmJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NzMyMzEwMjN8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Japanese", "Omakase", "Sushi"],
    available: true,
  },
  {
    id: 6,
    name: "Chef Lestari Putri",
    category: "Chef",
    specialty: "Pastry & Dessert Specialist",
    city: "Yogyakarta",
    area: "Sleman",
    lat: -7.7567,
    lng: 110.3782,
    priceMin: 1200000,
    priceMax: 5000000,
    rating: 4.6,
    reviews: 89,
    experience: 8,
    image: "https://images.unsplash.com/photo-1766232315004-25980447bb19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNoZWYlMjBjb29raW5nJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NzMyMzEwMzN8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Pastry", "Dessert", "Cake"],
    available: true,
  },

  // ── MUSISI ──
  {
    id: 7,
    name: "Rizal Firmansyah",
    category: "Musisi",
    specialty: "Jazz & Saxophone",
    city: "Jakarta Selatan",
    area: "Kemang",
    lat: -6.2601,
    lng: 106.8145,
    priceMin: 1800000,
    priceMax: 7500000,
    rating: 4.8,
    reviews: 198,
    experience: 12,
    image: "https://images.unsplash.com/photo-1708689792969-9edab5fdfcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWNpYW4lMjBzYXhvcGhvbmUlMjBpbmRvb3IlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzI3MjA2ODd8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Jazz", "Saxophone", "Bossa Nova"],
    available: true,
  },
  {
    id: 8,
    name: "Tara Anindita",
    category: "Musisi",
    specialty: "Acoustic Guitar & Pop",
    city: "Bandung",
    area: "Cihampelas",
    lat: -6.9022,
    lng: 107.6118,
    priceMin: 900000,
    priceMax: 3200000,
    rating: 4.7,
    reviews: 156,
    experience: 7,
    image: "https://images.unsplash.com/photo-1763566350311-0454bd42bea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBtdXNpY2lhbiUyMGd1aXRhcmlzdCUyMHBlcmZvcm1pbmd8ZW58MXx8fHwxNzczMjMxMDI0fDA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Acoustic", "Pop", "Folk"],
    available: true,
  },
  {
    id: 9,
    name: "Diandra Kusuma",
    category: "Musisi",
    specialty: "Violin & Classical",
    city: "Bali",
    area: "Ubud",
    lat: -8.5069,
    lng: 115.2625,
    priceMin: 2500000,
    priceMax: 9000000,
    rating: 5.0,
    reviews: 72,
    experience: 16,
    image: "https://images.unsplash.com/photo-1767998569881-003f30728849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW9saW4lMjBtdXNpY2lhbiUyMHdvbWFuJTIwY2xhc3NpY2FsJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzczMjMxMDMwfDA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Violin", "Classical", "Wedding"],
    available: true,
  },
  {
    id: 10,
    name: "Kevin Ardhana",
    category: "Musisi",
    specialty: "Piano & Jazz",
    city: "Jakarta Pusat",
    area: "Sudirman",
    lat: -6.2088,
    lng: 106.8232,
    priceMin: 2000000,
    priceMax: 8000000,
    rating: 4.9,
    reviews: 231,
    experience: 14,
    image: "https://images.unsplash.com/photo-1685195154261-c8167ca7f88c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFuaXN0JTIwcGxheWluZyUyMGdyYW5kJTIwcGlhbm8lMjBlbGVnYW50fGVufDF8fHx8MTc3MzIzMTAyN3ww&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Piano", "Jazz", "Corporate"],
    available: true,
  },
  {
    id: 11,
    name: "Maya Salsabila",
    category: "Musisi",
    specialty: "Vokal Jazz & Soul",
    city: "Surabaya",
    area: "Rungkut",
    lat: -7.3091,
    lng: 112.7808,
    priceMin: 1500000,
    priceMax: 5500000,
    rating: 4.6,
    reviews: 109,
    experience: 9,
    image: "https://images.unsplash.com/photo-1763566350311-0454bd42bea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBtdXNpY2lhbiUyMGd1aXRhcmlzdCUyMHBlcmZvcm1pbmd8ZW58MXx8fHwxNzczMjMxMDI0fDA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Vocal", "Jazz", "Soul", "RnB"],
    available: false,
  },
  {
    id: 12,
    name: "Dimas Prasetyo",
    category: "Musisi",
    specialty: "Akustik & Band Mini",
    city: "Yogyakarta",
    area: "Sleman",
    lat: -7.7516,
    lng: 110.4012,
    priceMin: 800000,
    priceMax: 4000000,
    rating: 4.5,
    reviews: 88,
    experience: 6,
    image: "https://images.unsplash.com/photo-1708689792969-9edab5fdfcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWNpYW4lMjBzYXhvcGhvbmUlMjBpbmRvb3IlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzI3MjA2ODd8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Acoustic", "Band", "Pop Indo"],
    available: true,
  },

  // ── BARTENDER ──
  {
    id: 13,
    name: "Marco Pratama",
    category: "Bartender",
    specialty: "Craft Cocktails & Flair",
    city: "Jakarta Selatan",
    area: "SCBD",
    lat: -6.2271,
    lng: 106.8082,
    priceMin: 1500000,
    priceMax: 8500000,
    rating: 4.9,
    reviews: 247,
    experience: 10,
    image: "https://images.unsplash.com/photo-1759646827243-9ec6cb0a1171?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMGx1eHVyeXxlbnwxfHx8fDE3NzI3MjA2ODV8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Craft Cocktail", "Flair", "Molecular"],
    available: true,
  },
  {
    id: 14,
    name: "Felicia Huang",
    category: "Bartender",
    specialty: "Mocktail & Signature Drinks",
    city: "Bali",
    area: "Canggu",
    lat: -8.6478,
    lng: 115.1385,
    priceMin: 1200000,
    priceMax: 6000000,
    rating: 4.8,
    reviews: 183,
    experience: 8,
    image: "https://images.unsplash.com/photo-1681412330003-2ce8e52f4aa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMHNoYWtlciUyMG1peGluZ3xlbnwxfHx8fDE3NzMyMzEwMjd8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Mocktail", "Tropical", "Halal Friendly"],
    available: true,
  },
  {
    id: 15,
    name: "Arif Nugroho",
    category: "Bartender",
    specialty: "Classic & Vintage Cocktails",
    city: "Jakarta Barat",
    area: "Pantai Indah Kapuk",
    lat: -6.1121,
    lng: 106.7310,
    priceMin: 1800000,
    priceMax: 7000000,
    rating: 4.7,
    reviews: 134,
    experience: 11,
    image: "https://images.unsplash.com/photo-1698054239930-1a96f42f87da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJ0ZW5kZXIlMjBtYWtpbmclMjBjb2NrdGFpbCUyMGJhciUyMGNvdW50ZXJ8ZW58MXx8fHwxNzczMjMxMDI0fDA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Classic", "Whiskey", "Gin"],
    available: true,
  },
  {
    id: 16,
    name: "Reza Maulana",
    category: "Bartender",
    specialty: "Mixology & Spirits Education",
    city: "Surabaya",
    area: "Tegalsari",
    lat: -7.2611,
    lng: 112.7375,
    priceMin: 1000000,
    priceMax: 5000000,
    rating: 4.6,
    reviews: 97,
    experience: 7,
    image: "https://images.unsplash.com/photo-1770043366320-0ffe6c323911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwYmFydGVuZGVyJTIwY3JhZnQlMjBjb2NrdGFpbCUyMGRhcmslMjBiYXJ8ZW58MXx8fHwxNzczMjMxMDMxfDA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Mixology", "Education", "Rum", "Vodka"],
    available: true,
  },
  {
    id: 17,
    name: "Nadia Susanto",
    category: "Bartender",
    specialty: "Botanical & Herbal Mixology",
    city: "Bandung",
    area: "Braga",
    lat: -6.9175,
    lng: 107.6058,
    priceMin: 1300000,
    priceMax: 5500000,
    rating: 4.8,
    reviews: 121,
    experience: 9,
    image: "https://images.unsplash.com/photo-1681412330003-2ce8e52f4aa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMHNoYWtlciUyMG1peGluZ3xlbnwxfHx8fDE3NzMyMzEwMjd8MA&ixlib=rb-4.1.0&q=80&w=400",
    tags: ["Botanical", "Herbal", "Wellness"],
    available: false,
  },
];

export function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `Rp ${(price / 1000000).toFixed(1).replace(".0", "")}jt`;
  }
  return `Rp ${(price / 1000).toFixed(0)}rb`;
}
