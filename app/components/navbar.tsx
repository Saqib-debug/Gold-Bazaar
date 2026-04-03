"use client";

import Link from "next/link";
import { useState } from "react";

interface GoldPrice {
  price: string;
  loading: boolean;
  error: boolean;
}

export default function Navbar() {
  const [gold] = useState<GoldPrice>({
    price: "",
    loading: false,
    error: true,
  });

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Gold Price", href: "/gold-price" },
    { label: "Feedbacks", href: "/feedbacks" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-[#F6F3F0] shadow-[0_-2px_4px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.05)]">
      <div className="max-w-6xl mx-auto px-6 h-11 flex items-center justify-between">
        <ul className="flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-black hover:text-[#BE890E] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* Gold Rate */}
          <div className="flex items-center gap-1.5 text-black text-sm">
            <span className="opacity-80 font-normal">
              24K Gold Rate (1 Tola):
            </span>
            <span className="opacity-60">Unavailable</span>
          </div>

          <div className="w-px h-4 bg-black opacity-20" />

          <Link href="/post-ad">
            <button className="flex items-center gap-1.5 bg-[#BE890E] hover:bg-[#A6700B] text-white text-sm font-semibold px-3 py-1 rounded-md transition-colors">
              POST AN AD
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
