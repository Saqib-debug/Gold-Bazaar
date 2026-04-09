"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import GoldAdCard, { GoldAdData } from "../../../components/GoldAdCard";
import { MapPin, Heart, Phone } from "lucide-react";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id;

  const [product, setProduct] = useState<GoldAdData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("goldFormData");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const adsArray = Array.isArray(parsed) ? parsed : [parsed];
        const found = adsArray.find(
          (ad: GoldAdData) => ad.id.toString() === productId,
        );
        if (found) setProduct(found);
      } catch (err) {
        console.error("Failed to parse localStorage data", err);
      }
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="text-center mt-20 text-gray-500">
        <p>Product not found.</p>
      </div>
    );
  }

  const weightNum = Number(product.weight) || 0;
  const tolaValue = (weightNum / 11.6638).toFixed(4);
  const priceNum = Number(product.price) || 0;
  const priceFormatted =
    priceNum >= 1000 ? `Rs ${(priceNum / 1000).toFixed(2)}K` : `Rs ${priceNum}`;

  const dateStr = product.date
    ? new Date(product.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

  return (
    <div className="min-h-screen bg-[#f0ece4] py-8 px-6">
      <div className="max-w-6xl mx-auto flex gap-10 items-start">
        {/* LEFT COLUMN: Image + Info Strip + Details */}
        <div className="flex-1 flex flex-col gap-12 min-w-0">
          {/* Image Card */}
          <div className="bg-white rounded-2xl border border-[#b8920a] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.3)] overflow-hidden">
            <div className="w-full h-[500px] bg-gray-100">
              <img
                src={product.image || "/placeholder-gold.jpg"}
                alt={product.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/600x480/e5d5a0/b8920a?text=Gold";
                }}
              />
            </div>
          </div>

          {/* Info Strip */}
          <div className="bg-[#F6F3F0] rounded-2xl border border-[#b8920a] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.5)] px-6 py-6 flex items-center justify-between min-h-[120px]">
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold text-gray-900">
                {priceFormatted}
              </p>
              <p className="text-lg text-gray-600 lowercase">{product.title}</p>
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                <MapPin size={14} />
                <span>{product.city}</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <p className="text-sm text-gray-400 font-medium uppercase tracking-wide">
                Gold Weight
              </p>
              <p className="text-lg font-semibold text-gray-700">
                {weightNum} grams{" "}
                <span className="text-yellow-600 font-medium">
                  ({tolaValue} tola)
                </span>
              </p>
              <p className="text-sm text-gray-400 mt-1">{dateStr}</p>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-[#F6F3F0] rounded-2xl border border-[#b8920a] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.25)] px-6 py-6 min-h-[160px]">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Details
            </h2>

            <div className="flex gap-4 mb-5">
              <div className="flex items-center overflow-hidden rounded-lg border border-[#b8920a] text-sm">
                <span className="bg-gray-50 px-4 py-2 text-gray-500 border-r border-[#b8920a]">
                  Gold Info
                </span>
                <span className="px-4 py-2 text-gray-800 font-medium">
                  {product.karat}
                </span>
              </div>

              <div className="flex items-center overflow-hidden rounded-lg border border-[#b8920a] text-sm">
                <span className="bg-gray-50 px-4 py-2 text-gray-500 border-r border-[#b8920a]">
                  Condition
                </span>
                <span className="px-4 py-2 text-gray-800 font-medium">
                  {product.condition || "Used"}
                </span>
              </div>
            </div>

            {product.description && (
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Description
                </p>
                <p className="text-base text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Seller Info Card (larger + bottom shadow) */}
        <div className="w-[360px] flex-shrink-0 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col gap-4">
          {/* Location pill + heart */}
          <div className="flex items-center gap-3 justify-between">
            <span
              className="inline-flex items-center gap-4 text-sm font-medium text-gray-700 px-4 py-1.5 rounded-full w-full"
              style={{
                background: "linear-gradient(to right, #d4a855, #f5f0e8)",
              }}
            >
              <MapPin size={13} className="text-gray-600" />
              {product.city}
            </span>
            <button className="text-gray-300 hover:text-red-500 transition-colors">
              <Heart size={20} />
            </button>
          </div>

          {/* Title */}
          <h1 className="text-xl font-medium text-gray-900 leading-snug">
            {product.title}
          </h1>

          {/* Price */}
          <p className="text-2xl font-bold text-yellow-600">{priceFormatted}</p>

          {/* Phone numbers */}
          {product.mobile && (
            <div className="text-sm text-gray-700">Phone: {product.mobile}</div>
          )}
          {product.secondaryMobile && (
            <div className="text-sm text-gray-700">
              Owner Number: {product.secondaryMobile}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
