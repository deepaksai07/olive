"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  "/assets/olive/22.png",
  "/assets/olive/23.png",
  "/assets/olive/24.png",
  "/assets/olive/25.png",
];

const ImageCTA = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#386641] py-0 overflow-hidden">
      {/* Image Carousel - rounded bottom shape */}
      <div className="relative mx-auto max-w-5xl px-6 pt-12">
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] md:aspect-[16/9] max-h-[600px]">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide}
                alt={`Lifestyle ${i + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Slide Dots */}
        <div className="flex items-center justify-center gap-2 mt-6 mb-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`rounded-full transition-all duration-300 ${
                i === activeSlide
                  ? "w-6 h-2 bg-white"
                  : "w-2 h-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* CTA Text */}
      <div className="text-center pb-20 px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Protect Your Family<br />From Hidden Toxins
        </h2>
        <button className="bg-white text-[#1F3824] px-8 py-4 rounded-full font-medium text-base hover:bg-gray-50 transition-colors">
          Sign up for Olive today
        </button>
      </div>
    </section>
  );
};

export default ImageCTA;
