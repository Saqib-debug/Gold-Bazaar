"use client";

import { useEffect, useState } from "react";
import GoldAdsList from "../../components/GoldAdsList";
import BudgetFilter from "../../components/BudgetFilter";
import { GoldAdData } from "@/components/GoldAdCard";

export default function ProductsSection() {
  const [ads, setAds] = useState<GoldAdData[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000000);
  const [budget, setBudget] = useState<[number, number]>([0, 1000000]);

  useEffect(() => {
    const stored = localStorage.getItem("goldFormData");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const adsArray: GoldAdData[] = Array.isArray(parsed)
          ? parsed
          : [parsed];
        setAds(adsArray);

        // No need to calculate min/max if already set
        // You can optionally set budget to current min/max
        setBudget([minPrice, maxPrice]);
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  return (
    <section className="py-10 px-4 bg-[#f2efe8] min-h-screen">
      <div className="max-w-7xl mx-auto flex gap-6 items-start">
        {/* Left Sidebar */}
        <div className="shrink-0">
          <BudgetFilter
            min={minPrice}
            max={maxPrice}
            value={budget}
            onChange={(val) => setBudget([val[0], val[1]])}
          />
        </div>

        {/* Ads List */}
        <div className="flex-1">
          <GoldAdsList budget={budget} />
        </div>
      </div>
    </section>
  );
}
