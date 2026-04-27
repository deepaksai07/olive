"use client";

import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, Share2, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-olive-green text-white py-24 px-6 rounded-t-[3rem] -mt-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Logo & About */}
          <div className="col-span-1 lg:col-span-1">
            <Image 
              src="/assets/olive/01.png" 
              alt="Olive" 
              width={120} 
              height={48} 
              className="h-10 w-auto mb-8 brightness-0 invert"
            />
            <p className="text-gray-200/80 leading-relaxed max-w-xs font-medium">
              The world&apos;s most accurate food scanner app. Helping families eat clean and live healthy since 2024.
            </p>

            <div className="flex gap-4 mt-8">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Globe size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Mail size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Share2 size={20} />
              </Link>
            </div>
          </div>



          {/* Links */}
          <div>
            <h4 className="text-xl font-bold mb-8">Solutions</h4>
            <ul className="space-y-4 text-gray-300">
              <li><Link href="#" className="hover:text-white transition-colors">Barcode Scanner</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Health Scores</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">AI Alternatives</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Expert Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Support</h4>
            <ul className="space-y-4 text-gray-300">
              <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* App Store Badge */}
          <div>
            <h4 className="text-xl font-bold mb-8">Get the App</h4>
            <div className="space-y-4">
               <button className="bg-black/40 border border-white/20 px-8 py-3 rounded-xl w-full flex items-center gap-3 hover:bg-black/60 transition-colors">
                  <div className="text-left">
                     <div className="text-[10px] opacity-70">Download on the</div>
                     <div className="text-sm font-bold">App Store</div>
                  </div>
               </button>
               <button className="bg-black/40 border border-white/20 px-8 py-3 rounded-xl w-full flex items-center gap-3 hover:bg-black/60 transition-colors">
                  <div className="text-left">
                     <div className="text-[10px] opacity-70">Get it on</div>
                     <div className="text-sm font-bold">Google Play</div>
                  </div>
               </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-sm">
          <p>© 2024 Olive App. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
