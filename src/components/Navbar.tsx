"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#F5FAF6]/90 backdrop-blur-sm border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/olive/01.png"
            alt="Olive Logo"
            width={120}
            height={40}
            className="h-9 w-auto"
          />
        </Link>

        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#1F3824]">
          <Link href="#" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
            Solutions <ChevronDown size={15} strokeWidth={2} className="mt-0.5" />
          </Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Features</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Pricing</Link>
          <Link href="#" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
            Blog <ChevronDown size={15} strokeWidth={2} className="mt-0.5" />
          </Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Restaurants</Link>
          <Link href="#" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
            Food <ChevronDown size={15} strokeWidth={2} className="mt-0.5" />
          </Link>
        </div>

        {/* Right: Auth */}
        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="text-[15px] font-medium text-[#1F3824] hover:opacity-70 transition-opacity px-3 hidden sm:block"
          >
            Sign in
          </Link>
          <Link
            href="#"
            className="bg-[#1F3824] text-white px-5 py-2.5 rounded-full text-[15px] font-medium flex items-center gap-2 hover:bg-[#2D5234] transition-colors shadow-sm"
          >
            Get Olive <span className="text-base">→</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
