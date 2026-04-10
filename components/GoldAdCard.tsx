"use client";

import { useState } from "react";
import { Heart, MapPin, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export interface GoldAdData {
  condition: string;
  description: string;
  id: number;
  title: string;
  city: string;
  karat: string;
  weight: number | string;
  price: number | string;
  image?: string;
  mobile: string;
  secondaryMobile: string;
  date: string;
}

interface GoldAdCardProps {
  data: GoldAdData;
  showWishlist?: boolean; // optional prop to show/hide heart
}

export default function GoldAdCard({
  data,
  showWishlist = true,
}: GoldAdCardProps) {
  const [wished, setWished] = useState(false);
  const router = useRouter();

  const weightNum = Number(data.weight) || 0;
  const tolaValue = (weightNum / 11.6638).toFixed(4);
  const priceNum = Number(data.price) || 0;
  const priceFormatted =
    priceNum >= 1000 ? `Rs ${(priceNum / 1000).toFixed(2)}K` : `Rs ${priceNum}`;

  const handleViewDetails = () => {
    router.push(`/products/${data.id}`);
  };

  return (
    <div className="w-[260px] rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
      <div className="w-full h-[150px] bg-gray-100 overflow-hidden">
        <img
          src={data.image || "/placeholder-gold.jpg"}
          alt={data.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/260x200/e5d5a0/b8920a?text=Gold";
          }}
        />
      </div>

      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-bold text-gray-900 leading-snug flex-1">
            {data.title}
          </p>

          {/* Heart button conditional rendering */}
          {showWishlist && (
            <button
              onClick={() => setWished((w) => !w)}
              className="shrink-0 mt-0.5"
            >
              <Heart
                size={18}
                className={
                  wished ? "fill-red-500 text-red-500" : "text-gray-400"
                }
              />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {weightNum} Grams .{" "}
            <span className="text-yellow-600 font-medium">
              ({tolaValue} tola)
            </span>
          </span>
          <span className="text-gray-600 font-medium">{data.karat}</span>
        </div>

        <p className="text-lg font-bold text-gray-900">{priceFormatted}</p>

        {/* Updated button to navigate to details page */}
        <button
          onClick={handleViewDetails}
          className="flex items-center gap-1 text-sm font-semibold text-yellow-600 hover:text-yellow-700 transition-colors w-fit"
        >
          View Seller Details
          <ChevronRight size={16} />
        </button>

        <div className="border-t border-gray-100 pt-2 flex items-center gap-1 text-xs text-gray-500">
          <MapPin size={13} className="text-gray-400 shrink-0" />
          <span>{data.city}</span>
        </div>
      </div>
    </div>
  );
}
