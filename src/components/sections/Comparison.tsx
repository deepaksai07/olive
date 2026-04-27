"use client";

import Image from "next/image";

const features = [
  { name: "Detailed Product Breakdown", olive: true, yuka: true, blyss: true },
  { name: "Comprehensive Water Data", olive: true, yuka: false, blyss: false },
  { name: "Seed Oil Free Dining Map", olive: true, yuka: false, blyss: false },
  { name: "Seed Oil Flagging", olive: true, yuka: false, blyss: true },
  { name: "Certified Lab-Testing Data", olive: true, yuka: false, blyss: false },
];

const CheckIcon = () => (
  <div className="w-9 h-9 rounded-full bg-[#AEB93E] flex items-center justify-center">
    <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
    </svg>
  </div>
);

const CrossIcon = () => (
  <div className="flex items-center justify-center">
    <svg className="w-6 h-6 text-red-500" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
    </svg>
  </div>
);

const Comparison = () => {
  return (
    <section className="py-20 px-6 bg-[#F5FAF6]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1F3824] mb-8 leading-tight">
            Olive Food Scanner App<br />vs. The Rest
          </h2>
          <button className="bg-[#253612] text-white px-8 py-3.5 rounded-full font-medium text-[16px] flex items-center gap-2.5 mx-auto hover:bg-[#1F3824] transition-colors">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download for iOS
          </button>
        </div>

        {/* Comparison Table */}
        <div className="bg-[#386641] rounded-[2.5rem] overflow-hidden">
          {/* Column Headers */}
          <div className="grid grid-cols-4 px-8 pt-10 pb-6">
            <div /> {/* Empty feature column */}
            {/* App Icons */}
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-2xl overflow-hidden relative bg-white/10 border border-white/20">
                <Image src="/assets/olive/01.png" alt="Olive" fill className="object-contain p-2" />
              </div>
            </div>
            <div className="flex justify-center">
              {/* Yuka - carrot icon */}
              <div className="w-14 h-14 rounded-2xl overflow-hidden relative bg-orange-400/20 border border-orange-400/30 flex items-center justify-center">
                <span className="text-3xl">🥕</span>
              </div>
            </div>
            <div className="flex justify-center">
              {/* Open Food Facts - B logo */}
              <div className="w-14 h-14 rounded-full overflow-hidden relative bg-gray-400/20 border border-gray-400/30 flex items-center justify-center">
                <span className="text-2xl font-black text-white/60">B</span>
              </div>
            </div>
          </div>

          {/* Feature Rows */}
          <div>
            {features.map((feature, index) => (
              <div
                key={index}
                className={`grid grid-cols-4 px-8 py-5 items-center ${
                  index < features.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <div className="text-white/90 text-sm font-medium pr-4">
                  {feature.name}
                </div>
                <div className="flex justify-center">
                  <CheckIcon />
                </div>
                <div className="flex justify-center">
                  {feature.yuka ? <CheckIcon /> : <CrossIcon />}
                </div>
                <div className="flex justify-center">
                  {feature.blyss ? <CheckIcon /> : <CrossIcon />}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom padding */}
          <div className="h-8" />
        </div>
      </div>
    </section>
  );
};

export default Comparison;
