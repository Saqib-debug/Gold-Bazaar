"use client";

import { useState, useRef, useEffect } from "react";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  items: string[];
}

export default function SearchBar({
  placeholder = "Search...",
  className = "",
  items,
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Filter items based on input
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div ref={searchRef} className={`relative w-full max-w-md ${className}`}>
      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onFocus={() => setSearchOpen(true)}
        placeholder={placeholder}
        className="w-full h-12 border  border-[#C2B99F] px-4 py-2 rounded-md text-sm outline-none placeholder-black focus:border-yellow-500 transition-colors"
      />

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
                className="w-full text-left px-4 py-2 text-sm hover:bg-yellow-50 transition-colors"
              >
                {item}
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-gray-400">No items found</p>
          )}
        </div>
      )}
    </div>
  );
}
