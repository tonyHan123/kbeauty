// app/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const CATEGORIES = ["Nail", "Hair", "Makeup", "Massage"] as const;
type Category = (typeof CATEGORIES)[number];

type PopularArea =
  | { id: "near"; name: "Near me"; subtitle: string; type: "near" }
  | { id: string; name: string; subtitle: string; type: "city" };

const POPULAR_AREAS: PopularArea[] = [
  {
    id: "near",
    name: "Near me",
    subtitle: "Find salons around your current location",
    type: "near",
  },
  {
    id: "seoul",
    name: "Seoul",
    subtitle: "Capital city · Korea",
    type: "city",
  },
  {
    id: "busan",
    name: "Busan",
    subtitle: "Beach & nightlife · Korea",
    type: "city",
  },
  {
    id: "daegu",
    name: "Daegu",
    subtitle: "Local vibes · Korea",
    type: "city",
  },
  {
    id: "incheon",
    name: "Incheon",
    subtitle: "Airport & city · Korea",
    type: "city",
  },
];

export default function HomePage() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [locationText, setLocationText] = useState("");
  const [showAreaPicker, setShowAreaPicker] = useState(false);

  // 🔹 검색 인풋 + 드롭다운 전체 박스 (바깥 클릭 감지용)
  const areaBoxRef = useRef<HTMLDivElement | null>(null);

  // 🔹 공통: 카테고리 / 지역 기준으로 search URL 만들고 이동
  const goToSearch = (cat: Category | null, location?: string, extra?: Record<string,string>) => {
    const params = new URLSearchParams();

    if (cat) params.set("category", cat.toLowerCase());
    if (location && location.trim()) params.set("location", location.trim());
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => params.set(k, v));
    }

    const query = params.toString();
    router.push(query ? `/search?${query}` : "/search");
  };

  const handleCategoryClick = (cat: Category) => {
    setSelectedCategory(cat);
    // 카테고리 누르면 자동으로 지역 선택 박스 열기
    setShowAreaPicker(true);
  };

  const handleAreaClick = (area: PopularArea) => {
    if (area.type === "near") {
      // 👇 나중에 실제 GPS 연동할 때 이 쿼리 사용하면 됨
      goToSearch(selectedCategory, undefined, { near: "1" });
      setShowAreaPicker(false);
      return;
    }

    // 도시 선택 시: 인풋에도 반영 + 바로 검색 페이지 이동
    setLocationText(area.name);
    setShowAreaPicker(false);
    goToSearch(selectedCategory, area.name);
  };

  const handleSearch = () => {
    if (!selectedCategory && !locationText.trim()) {
      // 아무 것도 없이 Search 눌렀을 땐 드롭다운만 열어줌
      setShowAreaPicker(true);
      return;
    }
    goToSearch(selectedCategory, locationText);
  };

  // 🔹 바깥 클릭하면 드롭다운 닫기
  useEffect(() => {
    if (!showAreaPicker) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!areaBoxRef.current) return;
      const target = event.target as Node;
      if (!areaBoxRef.current.contains(target)) {
        setShowAreaPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showAreaPicker]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 상단 헤더 */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-sm font-semibold text-emerald-700">
            Beauty & Wellness Booking in Korea
          </div>
          <div className="text-xs text-slate-500">
            Multi-language · Multi-currency
          </div>
        </div>
      </header>

      {/* 히어로 영역 */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-10">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Where do you want to get pampered today?
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 md:text-base">
          Book nail, hair, makeup, and massage services with verified local
          partners. Pay in your currency, we handle the rest.
        </p>

        {/* 🔹 검색 인풋 + 드롭다운 전체 래퍼 (바깥 클릭 감지 ref) */}
        <div className="mt-8" ref={areaBoxRef}>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                onFocus={() => setShowAreaPicker(true)}
                placeholder="Search city or area (e.g. Busan, Jeonju, Seoul)"
                className="w-full rounded-full border border-emerald-500/60 bg-white px-5 py-3 text-sm outline-none shadow-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <button
              onClick={handleSearch}
              className="rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              Search
            </button>
          </div>

          {/* 🔽 지역 선택 패널 (Tripadvisor 느낌) */}
          {showAreaPicker && (
            <div className="mt-3 rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <span>Popular areas in Korea</span>
                <button
                  onClick={() => setShowAreaPicker(false)}
                  className="rounded-full border px-3 py-1 text-[11px] font-medium hover:bg-slate-50"
                >
                  Close
                </button>
              </div>

              <ul className="divide-y divide-slate-100">
                {POPULAR_AREAS.map((area) => (
                  <li
                    key={area.id}
                    className="flex cursor-pointer items-center gap-4 px-6 py-4 hover:bg-slate-50"
                    onClick={() => handleAreaClick(area)}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xs font-semibold text-emerald-700">
                      {area.type === "near" ? "◎" : area.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {area.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {area.subtitle}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t px-6 py-3 text-xs text-slate-500">
                Tip: you can also just type the area name above and press Enter.
              </div>
            </div>
          )}
        </div>

        {/* 카테고리 버튼 */}
        <div className="mt-6 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`rounded-full border px-5 py-2 text-sm transition ${
                  isActive
                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Placeholder 섹션 */}
        <div className="mt-12 rounded-3xl border border-dashed border-slate-200 bg-white/60 px-6 py-10 text-center text-sm text-slate-500">
          Featured areas & partner shops will appear here soon. <br />
          For now, try a search with a category (e.g.{" "}
          <span className="font-semibold text-emerald-700">Nail</span>) and an
          area like <span className="font-semibold text-emerald-700">Busan</span>{" "}
          or <span className="font-semibold text-emerald-700">Seoul</span>.
        </div>
      </section>
    </main>
  );
}
