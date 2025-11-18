// lib/shops.ts

export type ServiceCategory = "nail" | "hair" | "makeup" | "massage";

export interface Shop {
  id: string;
  name: string;
  category: ServiceCategory;
  city: string;          // "Seoul", "Busan" 이런 식
  rating: number;        // 4.8
  reviewCount: number;   // 132
  priceFrom: number;     // 30000 (KRW)
  address: string;
  tags: string[];
  description: string;
}

export const SHOPS: Shop[] = [
  {
    id: "seoul-nail-001",
    name: "Seoul Glow Nail Studio",
    category: "nail",
    city: "Seoul",
    rating: 4.9,
    reviewCount: 124,
    priceFrom: 28000,
    address: "Gangnam-gu, Seoul",
    tags: ["Gel nail", "English OK", "Late night"],
    description: "Trendy gel designs with English-speaking staff in Gangnam.",
  },
  {
    id: "busan-nail-001",
    name: "Haeundae Beach Nails",
    category: "nail",
    city: "Busan",
    rating: 4.7,
    reviewCount: 89,
    priceFrom: 25000,
    address: "Haeundae-gu, Busan",
    tags: ["Beach view", "Simple art"],
    description: "Relaxing nail studio just 5 minutes from Haeundae Beach.",
  },
  {
    id: "seoul-hair-001",
    name: "Hongdae Color Lab",
    category: "hair",
    city: "Seoul",
    rating: 4.8,
    reviewCount: 210,
    priceFrom: 45000,
    address: "Mapo-gu, Seoul",
    tags: ["Coloring", "K-pop style"],
    description: "K-pop idol style haircuts and vivid coloring in Hongdae.",
  },
  {
    id: "busan-massage-001",
    name: "Busan Harbor Spa & Massage",
    category: "massage",
    city: "Busan",
    rating: 4.6,
    reviewCount: 65,
    priceFrom: 60000,
    address: "Yeongdo-gu, Busan",
    tags: ["Aroma", "Couple room"],
    description: "Harbor-view spa with aroma and deep tissue massage.",
  },
  {
    id: "seoul-makeup-001",
    name: "Gangnam Wedding Makeup",
    category: "makeup",
    city: "Seoul",
    rating: 4.9,
    reviewCount: 150,
    priceFrom: 90000,
    address: "Seocho-gu, Seoul",
    tags: ["Wedding", "Photo shoot"],
    description: "Professional studio for pre-wedding and photo shoot makeup.",
  },
];

// ✅ 검색 함수 추가
export function searchShops(params: { category?: string | null; location?: string | null }) {
  const category = params.category?.toLowerCase().trim();
  const location = params.location?.toLowerCase().trim();

  return SHOPS.filter((shop) => {
    // 카테고리 필터 (nail/hair/…)
    if (category && shop.category !== category) {
      return false;
    }

    // 지역 필터 (city 안에 location 문자열 포함 여부)
    if (location) {
      const city = shop.city.toLowerCase();
      if (!city.includes(location)) {
        return false;
      }
    }

    return true;
  });
}
