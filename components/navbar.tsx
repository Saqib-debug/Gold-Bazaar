"use client";

import Link from "next/link";
import { useState } from "react";
// import GoldRate from "./GoldRate";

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
    <nav className="relative z-50 isolate w-full h-[65px] bg-[#f2efe8] border-t border-[#C2B99F] shadow-[0_12px_15px_rgba(0,0,0,0.05)]">
      {" "}
      <div className="max-w-7xl mx-auto px-6 h-15 flex items-center justify-between">
        <ul className="flex items-center gap-6 pl-0 pr-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-base text-[14px] font-medium text-[#444854] uppercase hover:text-[#BE890E] transition-colors"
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
              24 Karat used Gold Rate (1 Tola):
            </span>
            <span className="opacity-60">487500</span>
          </div>

          <Link href="/post-ad">
            <button className="flex items-center gap-1.5 bg-[#BE890E] hover:bg-[#A6700B] text-white text-sm font-semibold px-4 py-2.5 rounded transition-colors">
              POST AN AD
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
