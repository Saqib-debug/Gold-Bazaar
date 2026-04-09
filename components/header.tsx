"use client";

import Link from "next/link";
import SearchBar from "./ui/SearchBar";
import { useState } from "react";
import { MapPin, Moon, User } from "lucide-react";

const CITIES = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];
const SEARCH_ITEMS = [
  "Gold Rings",
  "Gold Necklaces",
  "Gold Bangles",
  "Gold Earrings",
  "Gold Bracelets",
  "Gold Pendants",
];

export default function Header() {
  const [city, setCity] = useState("Select City");
  const [cityOpen, setCityOpen] = useState(false);

  return (
    <header className="w-full h-[72px] shadow-md bg-[#f2efe8]">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <img src="/gold_bazaar_logo.png" alt="logo" className="h-12" />
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md pl-15">
          <SearchBar items={SEARCH_ITEMS} placeholder="Search jewellery..." />
        </div>

        {/* Right controls */}
        {/* Right controls */}
        <div className="flex items-center ml-auto gap-4 shrink-0">
          {" "}
          {/* City Selector */}
          <div className="relative">
            <button
              onClick={() => setCityOpen(!cityOpen)}
              className="flex items-center gap-1.5 text-sm text-gray-800 hover:text-yellow-600 transition-colors"
            >
              <MapPin size={18} />
              {city}
            </button>
            {cityOpen && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 min-w-[140px] overflow-hidden">
                {CITIES.map((c) => (
                  <button
                    key={c}
                    onMouseDown={() => {
                      setCity(c);
                      setCityOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm ${
                      city === c
                        ? "bg-yellow-50 text-yellow-600 font-medium"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Moon icon */}
          <button className="text-gray-700 hover:text-yellow-600 transition-colors">
            <Moon size={18} />
          </button>
          {/* Login */}
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-sm text-gray-800 hover:text-yellow-600 transition-colors"
          >
            <User size={18} />
            Login
          </Link>
          {/* Register */}
          <Link href="/register">
            <button className="bg-[#BE890E] hover:bg-yellow-600 text-white px-2 py-1.5 rounded text-sm font-semibold transition-colors">
              Register
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}
