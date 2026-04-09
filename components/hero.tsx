"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const CITIES = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];
const KARATS = ["16K", "17K", "18K", "19K", "20K", "21K", "22K", "23K", "24K"];

export default function HeroSection() {
  const [city, setCity] = useState("");
  const [karat, setKarat] = useState("");

  return (
    <section className="w-full py-16  px-4 min-h-[20rem] flex flex-col justify-center items-center gap-8 bg-[url('/banner.jpg')] bg-no-repeat bg-cover bg-center">
      {/* Title */}
      <div className="text-center  text-black">
        <h1 className="text-3xl sm:text-4xl  mb-2">Find Gold in Pakistan</h1>
        <p className="text-sm sm:text-base text-black/80">
          With thousands of gold, we have just the right one for you
        </p>
      </div>

      {/* Dropdowns + Search Button */}
      <div className="flex items-center w-full max-w-2xl gap-[5px]">
        {/* City Dropdown */}
        <div className="relative flex-1">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full h-11 px-4 pr-8 bg-white text-gray-700 text-sm rounded-md border-0 outline-none appearance-none cursor-pointer"
          >
            <option value="">Select City</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
            ▾
          </span>
        </div>

        {/* Divider */}
        <div className="gap-[10px]" />

        {/* Karat Dropdown */}
        <div className="relative flex-1">
          <select
            value={karat}
            onChange={(e) => setKarat(e.target.value)}
            className="w-full h-11 px-4 pr-8 bg-white text-gray-700 text-sm rounded-md outline-none appearance-none cursor-pointer"
          >
            <option value="">Select Karat</option>
            {KARATS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
            ▾
          </span>
        </div>

        {/* Search Button */}
        <button className="h-11 px-4 bg-[#c17f10] hover:bg-[#a86d0d] text-white rounded-md flex items-center justify-center transition-colors">
          <Search size={18} />
        </button>
      </div>
    </section>
  );
}
