"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="py-12 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#386641] rounded-[2rem] p-10 md:p-12">
          {/* Top section - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Column 1: Explore More */}
            <div>
              <h4 className="text-white font-semibold text-base mb-5">Explore More Olive Tools</h4>
              <ul className="space-y-3">
                {["Explore Foods", "Allergy Scanner App", "Gluten Free Scanner", "Dairy Free App", "Food Ingredient Checker"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-white/60 text-sm hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: About */}
            <div>
              <h4 className="text-white font-semibold text-base mb-5">About</h4>
              <ul className="space-y-3">
                {["Blog", "Email us", "Contact us"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-white/60 text-sm hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Logo + Newsletter */}
            <div>
              {/* Logo */}
              <div className="mb-4">
                <Image
                  src="/assets/olive/01.png"
                  alt="Olive Logo"
                  width={120}
                  height={40}
                  className="h-10 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-white/60 text-sm mb-5 leading-relaxed">
                Get the latest lab testing data sent directly to your inbox.
              </p>
              {/* Email signup */}
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm px-4 py-2.5 rounded-full outline-none focus:border-white/50 transition-colors"
                />
                <button className="bg-white text-[#1F3824] px-5 py-2.5 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors flex-shrink-0">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-5 text-sm text-white/50">
                {["Terms of Service", "Privacy Policy", "Refund Policy", "Medical Consent", "Sign in"].map((item) => (
                  <Link key={item} href="#" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                ))}
              </div>
              <p className="text-white/50 text-sm">© 2026 Olive Inc.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
