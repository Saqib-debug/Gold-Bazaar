import { useEffect, useState } from "react";
import GoldAdCard, { GoldAdData } from "./GoldAdCard";

interface GoldAdsListProps {
  showWishlist?: boolean;
  budget?: [number, number]; // optional filter range
}

export default function GoldAdsList({
  showWishlist = true,
  budget,
}: GoldAdsListProps) {
  const [ads, setAds] = useState<GoldAdData[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("goldFormData");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAds(
          Array.isArray(parsed)
            ? (parsed as GoldAdData[])
            : [parsed as GoldAdData],
        );
      } catch (err) {
        console.error("Failed to parse localStorage data", err);
      }
    }
  }, []);

  // Only filter if budget is provided
  const filteredAds: GoldAdData[] = budget
    ? ads.filter((ad: GoldAdData) => {
        const price = Number(ad.price); // convert to number
        return price >= budget[0] && price <= budget[1];
      })
    : ads;

  if (!filteredAds.length) {
    return <p className="text-gray-400 text-sm p-4">No ads found.</p>;
  }

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredAds.map((ad: GoldAdData) => (
          <GoldAdCard key={ad.id} data={ad} showWishlist={showWishlist} />
        ))}
      </div>
    </div>
  );
}
