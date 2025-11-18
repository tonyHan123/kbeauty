// app/search/page.tsx
"use client";

import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { searchShops } from "@/lib/shops";


type Category = "Nail" | "Hair" | "Makeup" | "Massage";

type Service = {
  id: string;
  name: string;
  category: Category;
  city: string;
  area: string;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  thumbnailColor: string;
};

const ALL_SERVICES: Service[] = [
  {
    id: "1",
    name: "Haeundae Glow Nail Studio",
    category: "Nail",
    city: "Busan",
    area: "Haeundae",
    rating: 4.9,
    reviewCount: 128,
    priceFrom: 35,
    thumbnailColor: "from-emerald-500 to-emerald-300",
  },
  {
    id: "2",
    name: "Seomyeon Hair & Color Lab",
    category: "Hair",
    city: "Busan",
    area: "Seomyeon",
    rating: 4.7,
    reviewCount: 86,
    priceFrom: 45,
    thumbnailColor: "from-sky-500 to-cyan-400",
  },
  {
    id: "3",
    name: "Gangnam Makeup Atelier",
    category: "Makeup",
    city: "Seoul",
    area: "Gangnam",
    rating: 4.8,
    reviewCount: 203,
    priceFrom: 70,
    thumbnailColor: "from-fuchsia-500 to-pink-400",
  },
  {
    id: "4",
    name: "Hongdae Relax Massage",
    category: "Massage",
    city: "Seoul",
    area: "Hongdae",
    rating: 4.6,
    reviewCount: 59,
    priceFrom: 55,
    thumbnailColor: "from-amber-500 to-orange-400",
  },
  {
    id: "5",
    name: "Centum City Nail & Spa",
    category: "Nail",
    city: "Busan",
    area: "Centum City",
    rating: 4.9,
    reviewCount: 92,
    priceFrom: 40,
    thumbnailColor: "from-teal-500 to-emerald-400",
  },
  {
    id: "6",
    name: "Itaewon Hair & Style",
    category: "Hair",
    city: "Seoul",
    area: "Itaewon",
    rating: 4.5,
    reviewCount: 44,
    priceFrom: 50,
    thumbnailColor: "from-indigo-500 to-blue-400",
  },
];

function capitalize(str: string | null): string | null {
  if (!str) return null;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

const CATEGORY_LABELS: { key: Category | "All"; label: string }[] = [
  { key: "All", label: "All services" },
  { key: "Nail", label: "Nail" },
  { key: "Hair", label: "Hair" },
  { key: "Makeup", label: "Makeup" },
  { key: "Massage", label: "Massage" },
];

export default function SearchPage() {
  const router = useRouter();
  const params = useSearchParams();

  const categoryParam = params.get("category"); // nail, hair ...
  const locationParam = params.get("location"); // Busan, Seoul ...

  const category = useMemo(
    () => (categoryParam ? (capitalize(categoryParam) as Category) : null),
    [categoryParam]
  );
  const locationText = locationParam ?? "";

  const filtered = useMemo(() => {
    return ALL_SERVICES.filter((s) => {
      const matchCategory = category ? s.category === category : true;
      const matchLocation = locationText
        ? `${s.city} ${s.area}`.toLowerCase().includes(locationText.toLowerCase())
        : true;
      return matchCategory && matchLocation;
    });
  }, [category, locationText]);

  const headingText = (() => {
    if (category && locationText) return `"${locationText}" matches for ${category.toLowerCase()}`;
    if (category) return `${category} in Korea`;
    if (locationText) return `"${locationText}" matches in Korea`;
    return "All beauty & wellness results";
  })();

  const resultCountText =
    filtered.length === 1 ? "1 place found" : `${filtered.length} places found`;

  const updateCategory = (next: Category | "All") => {
    const search = new URLSearchParams(params.toString());
    if (next === "All") {
      search.delete("category");
    } else {
      search.set("category", next.toLowerCase());
    }
    router.push(`/search?${search.toString()}`);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 간단 상단바 */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button
            onClick={() => router.push("/")}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Beauty Booking
          </button>
          <button
            onClick={() => router.push("/")}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            Back to home
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {headingText}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{resultCountText}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-[260px,minmax(0,1fr)]">
          {/* 가로 필터 버튼 바 */}
<div className="flex gap-3 overflow-x-auto pb-2 mb-6">
  {CATEGORY_LABELS.map((c) => {
    const isActive = (c.key === "All" && !category) || c.key === category;

    return (
      <button
        key={c.key}
        onClick={() => updateCategory(c.key)}
        className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition 
          ${
            isActive
              ? "bg-emerald-600 text-white border-emerald-600"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
          }
        `}
      >
        {c.label}
      </button>
    );
  })}
</div>


          {/* 오른쪽 결과 리스트 */}
          <div className="space-y-4">
            {filtered.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500">
                No shops match your search yet. Try another area name (e.g.{" "}
                <b>Busan</b>, <b>Seoul</b>) or a different category.
              </div>
            )}

            {filtered.map((s) => (
              <article
                key={s.id}
                className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row">
                  {/* 왼쪽 썸네일 (크게) */}
                  <div className="relative h-40 w-full md:h-44 md:w-64">
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${s.thumbnailColor}`}
                    />
                    <div className="absolute inset-0 bg-black/15" />
                    <div className="relative flex h-full w-full flex-col justify-end p-4 text-xs text-white">
                      <div className="font-semibold">
                        {s.area}, {s.city}
                      </div>
                      <div className="mt-1 text-[11px] text-white/80">
                        Example photo placeholder
                      </div>
                    </div>
                  </div>

                  {/* 오른쪽 텍스트 */}
                  <div className="flex flex-1 flex-col justify-between px-4 py-4 md:px-6">
                    <div>
                      <div className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                        {s.category}
                      </div>
                      <h2 className="mt-2 text-base font-semibold text-slate-900 md:text-lg">
                        {s.name}
                      </h2>
                      <div className="mt-1 text-xs text-slate-500">
                        {s.area}, {s.city}, Korea
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
                          ★ {s.rating.toFixed(1)}
                          <span className="text-[11px] text-emerald-800">
                            ({s.reviewCount} reviews)
                          </span>
                        </span>
                        <span className="text-slate-600">
                          From <b>${s.priceFrom}</b> / basic service
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-2 text-xs text-slate-600 md:text-[13px]">
                        Sample description: bilingual staff, easy access for
                        foreigners, card & mobile payments accepted. Perfect for
                        visitors who want a smooth beauty experience without
                        language barriers.
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700">
                        View details & book
                      </button>
                      <button className="text-xs font-medium text-emerald-700 hover:text-emerald-800">
                        Save to wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
