"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const phoneScreens = [
  "/assets/images/phones/screen-1.webp",
  "/assets/images/phones/screen-2.webp",
  "/assets/images/phones/screen-3.webp",
  "/assets/images/phones/screen-4.webp",
  "/assets/images/phones/screen-5.webp",
];

const PhoneMockup = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-cycle through screens
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phoneScreens.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getPrevIndex = (offset: number) => {
    return (activeIndex - offset + phoneScreens.length) % phoneScreens.length;
  };

  const getNextIndex = (offset: number) => {
    return (activeIndex + offset) % phoneScreens.length;
  };

  return (
    <div className="relative mt-16 flex items-center justify-center w-full max-w-5xl">
      {/* Side ghost images - left */}
      <div className="absolute left-0 md:left-[10%] top-1/2 -translate-y-1/2 flex items-center gap-4 opacity-40 blur-[2px] scale-75 -translate-x-8 hidden lg:flex">
        <div className="w-[180px] h-[380px] bg-white rounded-[2rem] overflow-hidden relative shadow-lg">
          <Image src={phoneScreens[getPrevIndex(2)]} alt="" fill className="object-cover" />
        </div>
        <div className="w-[200px] h-[420px] bg-white rounded-[2rem] overflow-hidden relative shadow-lg transform scale-110">
          <Image src={phoneScreens[getPrevIndex(1)]} alt="" fill className="object-cover" />
        </div>
      </div>

      {/* Side ghost images - right */}
      <div className="absolute right-0 md:right-[10%] top-1/2 -translate-y-1/2 flex items-center gap-4 opacity-40 blur-[2px] scale-75 translate-x-8 hidden lg:flex">
        <div className="w-[200px] h-[420px] bg-white rounded-[2rem] overflow-hidden relative shadow-lg transform scale-110">
          <Image src={phoneScreens[getNextIndex(1)]} alt="" fill className="object-cover" />
        </div>
        <div className="w-[180px] h-[380px] bg-white rounded-[2rem] overflow-hidden relative shadow-lg">
          <Image src={phoneScreens[getNextIndex(2)]} alt="" fill className="object-cover" />
        </div>
      </div>

      {/* Main Phone Mockup */}
      <div className="relative z-20 w-[280px] sm:w-[320px] md:w-[360px]">
        {/* Phone Frame */}
        <div className="relative bg-white rounded-[3rem] shadow-[0_30px_80px_-10px_rgba(56,102,65,0.25)] border-4 border-gray-100 overflow-hidden" style={{ aspectRatio: '9/19.5' }}>
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[100px] h-[26px] bg-black rounded-full z-50 flex items-center justify-end pr-2">
            <div className="w-3 h-3 rounded-full bg-[#1F1F1F] border border-gray-700 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="absolute inset-0">
            <Image
              src={phoneScreens[activeIndex]}
              alt="Olive App Screen"
              fill
              className="object-cover transition-opacity duration-500"
              key={activeIndex}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
