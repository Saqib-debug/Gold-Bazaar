// app/page.tsx
"use client";

import HeroSection from "../components/hero";
import GoldAdsList from "..//components/GoldAdsList"; // wrapper for multiple cards

export default function Home() {
  return (
    <main className="bg-[#f2efe8]">
      <HeroSection />
      {/* Show multiple ads on Home Page */}
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Sell Your Gold on GoldBazar and Get the Best Price
        </h1>
        <GoldAdsList showWishlist={false} />
      </div>
    </main>
  );
}
