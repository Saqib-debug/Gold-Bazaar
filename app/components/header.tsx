"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { MapPin, User } from "lucide-react";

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
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const cityRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (cityRef.current && !cityRef.current.contains(e.target as Node))
        setCityOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredItems = SEARCH_ITEMS.filter((item) =>
    item.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <header className="w-full shadow-md bg-[#F6F3F0]  transition-colors">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">

        {/* LEFT — Logo */}
        <Link href="/" className="shrink-0">
          <img src="/gold_bazaar_logo.png" alt="logo" className="h-12" />
        </Link>

        {/* CENTER — Search Bar */}
        <div ref={searchRef} className="relative w-full max-w-md">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search jewelry..."
  className="w-full h-12 border border-gray-300 px-4 py-2 rounded-md text-sm outline-none bg-[#F6F3F0] placeholder-black placeholder:font-semibold focus:border-yellow-500 transition-colors"
          />

          {/* Suggestions Dropdown */}
          {searchOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <button
                    key={item}
                    onMouseDown={() => {
                      setSearchValue(item);
                      setSearchOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-yellow-50 flex items-center gap-2 transition-colors"
                  >
                    <User size={14} className="text-gray-400 shrink-0" />
                    {item}
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-gray-400">No items found</p>
              )}
            </div>
          )}
        </div>

        {/* RIGHT — Controls */}
        <div className="flex items-center gap-4 shrink-0">

          {/* City Selector */}
          <div ref={cityRef} className="relative">
            <button
              onClick={() => setCityOpen((o) => !o)}
              className="flex items-center gap-1 text-sm bg-transparent border-none outline-none text-gray-800 hover:text-yellow-500 transition-colors cursor-pointer"
            >
              <MapPin size={16} className="text-black shrink-0" />
              <span>{city}</span>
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
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                      ${city === c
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

          {/* Login */}
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-sm text-gray-800 hover:text-yellow-500 transition-colors"
          >
            <User size={16} className="shrink-0" />
            <span>Login</span>
          </Link>

          {/* Register */}
          <Link href="/register">
            <button className="bg-[#BE890E] hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
              Register
            </button>
          </Link>

        </div>
      </div>
    </header>
  );
}