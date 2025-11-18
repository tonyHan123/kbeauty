// app/results/page.tsx
"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { SHOPS, ServiceCategory } from "@/lib/shops";

const SERVICE_TABS: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All services" },
  { id: "nail", label: "Nail" },
  { id: "hair", label: "Hair" },
  { id: "makeup", label: "Makeup" },
  { id: "massage", label: "Massage" },
];

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryParam = (searchParams.get("category") ?? "all") as "all" | ServiceCategory;
  const cityParam = searchParams.get("city") ?? "";

  // 🔍 필터링 로직
  const filtered = SHOPS.filter((shop) => {
    const matchCategory = categoryParam === "all" || shop.category === categoryParam;

    const matchCity =
      !cityParam.trim() ||
      shop.city.toLowerCase().includes(cityParam.toLowerCase()) ||
      shop.address.toLowerCase().includes(cityParam.toLowerCase());

    return matchCategory && matchCity;
  });

  const handleTabClick = (id: "all" | ServiceCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id === "all") {
      params.delete("category");
    } else {
      params.set("category", id);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const placesFound = filtered.length;
  const cityLabel = cityParam || "Korea";

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-emerald-700 font-medium mb-1">
              Beauty & wellness in {cityLabel}
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              All beauty & wellness results
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {placesFound} place{placesFound === 1 ? "" : "s"} found
            </p>
          </div>

          <button
            onClick={() => router.push("/")}
            className="text-sm text-slate-500 underline underline-offset-4 hover:text-slate-700"
          >
            Back to home
          </button>
        </div>

        {/* 필터 탭 (Tripadvisor 느낌 가로 배치) */}
        <section className="mb-6 rounded-2xl border bg-white shadow-sm px-5 py-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-800">Filter results</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SERVICE_TABS.map((tab) => {
              const active = categoryParam === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`rounded-full border px-4 py-2 text-xs md:text-sm ${
                    active
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 결과 리스트 */}
        <section className="space-y-4">
          {filtered.map((shop) => (
            <article
              key={shop.id}
              className="group overflow-hidden rounded-2xl border bg-white shadow-sm flex flex-col md:flex-row"
            >
              {/* 왼쪽: 이미지 대신 컬러 블록 (나중에 진짜 이미지로 교체 가능) */}
              <div className="md:w-64 bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-end p-4">
                <div>
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                    {shop.category.toUpperCase()}
                  </span>
                  <p className="mt-2 text-sm text-white/90">
                    From ₩{shop.priceFrom.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* 오른쪽: 내용 */}
              <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center md:gap-4">
                <div className="flex-1">
                  <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-1">
                    {shop.name}
                  </h2>
                  <p className="text-sm text-emerald-700 font-medium mb-1">
                    ★ {shop.rating.toFixed(1)} · {shop.reviewCount} reviews
                  </p>
                  <p className="text-sm text-slate-600 mb-1">{shop.address}</p>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {shop.description}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {shop.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 md:mt-0 md:w-40 flex flex-col items-end gap-2">
                  <p className="text-sm text-slate-500">
                    From{" "}
                    <span className="font-semibold text-slate-900">
                      ₩{shop.priceFrom.toLocaleString()}
                    </span>
                  </p>
                  <button className="rounded-full bg-emerald-600 px-4 py-2 text-xs md:text-sm font-semibold text-white hover:bg-emerald-700">
                    View details
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-500">
              No shops found for this combination yet.  
              Try another city or service type — we’re still onboarding partners.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
