"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const points = [
  "Effortless food scanning",
  "Peace of mind for parents",
  "Healthy product recommendations",
];

const FinalCTA = () => {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[450px] md:min-h-[500px]">
          {/* Background Image */}
          <Image
            src="/assets/olive/19.png"
            alt="Family dining together"
            fill
            className="object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Decorative olive outline shapes */}
          <div className="absolute right-8 bottom-16 opacity-30 hidden md:block">
            <svg width="200" height="260" viewBox="0 0 200 260" fill="none">
              <ellipse cx="100" cy="130" rx="80" ry="120" stroke="white" strokeWidth="1.5" />
              <ellipse cx="100" cy="130" rx="50" ry="85" stroke="white" strokeWidth="1.5" transform="rotate(30 100 130)" />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-center max-w-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Keep your family<br />safe with Olive
            </h2>
            <ul className="space-y-3 mb-8">
              {points.map((point, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#386641] flex items-center justify-center flex-shrink-0">
                    <Check size={13} className="text-white" strokeWidth={3} />
                  </div>
                  <span className="text-white font-medium">{point}</span>
                </li>
              ))}
            </ul>
            <button className="bg-white text-[#1F3824] px-7 py-3.5 rounded-full font-medium text-base flex items-center gap-2 w-fit hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 fill-[#1F3824]" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Download for iOS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
