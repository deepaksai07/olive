"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const monthlyFeatures = [
  "Unlimited Scans",
  "Unlimited Database Searches",
  "Comprehensive Lab-Testing Data",
];

const yearlyFeatures = [
  "Everything in monthly plan",
  "Get 7 months free",
  "60% Savings",
];

const Pricing = () => {
  return (
    <section className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative flower watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[500px] opacity-[0.07] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(45 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(90 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(135 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(180 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(225 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(270 100 100)" />
          <ellipse cx="100" cy="40" rx="25" ry="40" fill="#386641" transform="rotate(315 100 100)" />
          <circle cx="100" cy="100" r="20" fill="#386641" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1F3824] leading-tight">
            Healthy Choices<br />Honest Pricing
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {/* Olive mascot positioned above the cards */}
          <div className="absolute -top-16 left-4 z-10">
            <Image
              src="/assets/olive/03.png"
              alt="Olive mascot"
              width={72}
              height={72}
              className="object-contain"
            />
          </div>

          {/* Monthly Plan - Light */}
          <div className="bg-[#EFF6F1] rounded-3xl p-8 flex flex-col">
            <p className="text-[#1F3824] font-medium mb-2">Monthly</p>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-5xl font-bold text-[#1F3824]">$14.99</span>
              <span className="text-[#1F3824]/50 text-sm">/monthly</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {monthlyFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#386641] flex items-center justify-center flex-shrink-0">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                  <span className="text-[#1F3824] text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-[#253612] text-white py-4 rounded-full font-medium text-base hover:bg-[#1F3824] transition-colors">
              Subscribe
            </button>
          </div>

          {/* Yearly Plan - Dark */}
          <div className="bg-[#386641] rounded-3xl p-8 flex flex-col">
            <p className="text-white/70 font-medium mb-2">Yearly</p>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-bold text-white">$69.99</span>
              <span className="text-white/40 text-sm line-through">$179.88</span>
              <span className="text-white/50 text-sm">/yearly</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {yearlyFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                  <span className="text-white text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-white text-[#1F3824] py-4 rounded-full font-medium text-base hover:bg-gray-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
