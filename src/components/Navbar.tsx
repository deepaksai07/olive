"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-olive-light/80 backdrop-blur-md border-b border-olive-green/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image 
            src="/assets/olive/01.png" 
            alt="Olive Logo" 
            width={120} 
            height={48} 
            className="h-10 w-auto"
          />
        </Link>



        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-700">
          <Link href="#" className="flex items-center gap-1 hover:text-olive-green transition-colors">
            Solutions <ChevronDown size={16} strokeWidth={2.5} />
          </Link>
          <Link href="#" className="hover:text-olive-green transition-colors">Features</Link>
          <Link href="#" className="hover:text-olive-green transition-colors">Pricing</Link>
          <Link href="#" className="flex items-center gap-1 hover:text-olive-green transition-colors">
            Blog <ChevronDown size={16} strokeWidth={2.5} />
          </Link>
          <Link href="#" className="hover:text-olive-green transition-colors">Restaurants</Link>
          <Link href="#" className="flex items-center gap-1 hover:text-olive-green transition-colors">
            Food <ChevronDown size={16} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Right: Auth */}
        <div className="flex items-center gap-4">
          <Link href="#" className="text-[15px] font-semibold hover:text-olive-green transition-colors px-4">
            Sign in
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-olive-green text-white px-6 py-2.5 rounded-full text-[15px] font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-sm"
          >
            Get Olive <span className="text-lg">→</span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
