"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const benefitCards = [
  {
    title: "Achieve Nutritional Clarity",
    points: [
      "Olive breaks down every ingredient into clear, actionable information.",
      "Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.",
      "Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.",
    ],
    image: "/assets/olive/06.png",
    imageBg: "bg-[#EAF5EC]",
  },
  {
    title: "Proactive Ingredient Filtering",
    points: [
      "Olive flags harmful additives and controversial ingredients before they become mainstream concerns.",
      "Keeps you ahead of potential food safety concerns.",
      "Gives busy parents the confidence to make safer food choices every time.",
    ],
    image: "/assets/olive/15.png",
    imageBg: "bg-[#FFE8EC]",
  },
  {
    title: "Real Health Outcomes for Your Family",
    points: [
      "Empowers parents to feel more in control of their family's health.",
      "Delivers personalized suggestions for healthier food choices.",
      "Promotes long-term well-being through informed, balanced decisions.",
    ],
    image: "/assets/olive/17.png",
    imageBg: "bg-[#FFF8E0]",
  },
];

const HealthBenefits = () => {
  return (
    <section className="bg-[#386641] py-20 px-6 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-start">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Health Benefits of Using Olive
          </h2>
          <div className="md:pt-6">
            <p className="text-white/70 text-base leading-relaxed mb-6">
              Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health.
            </p>
            <button className="bg-white text-[#1F3824] px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-100 transition-colors w-fit">
              <svg className="w-4 h-4 fill-[#1F3824]" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Download for iOS
            </button>
          </div>
        </div>

        {/* Benefit Cards */}
        <div className="space-y-6">
          {benefitCards.map((card, index) => (
            <div
              key={index}
              className="bg-[#F5FAF6] rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              {/* Text Side */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-[#1F3824] mb-6">
                  {card.title}
                </h3>
                <ul className="space-y-4">
                  {card.points.map((point, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#386641] flex items-center justify-center mt-0.5">
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-[#1F3824]/70 text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Side */}
              <div className={`relative min-h-[280px] md:min-h-[320px] ${card.imageBg}`}>
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain p-6"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;
