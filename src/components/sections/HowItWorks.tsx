"use client";

import Image from "next/image";

const steps = [
  {
    title: "Scan & Detect",
    description: "When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.",
    image: "/assets/olive/16.png",
    bg: "bg-[#F5FAF6]",
  },
  {
    title: "Data Analysis & Validation",
    description: "After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess",
    image: "/assets/olive/05.png",
    bg: "bg-[#F5FAF6]",
  },
  {
    title: "Actionable Insights & Recommendations",
    description: "Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.",
    image: "/assets/olive/08.png",
    bg: "bg-[#F5FAF6]",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 px-6 bg-[#F5FAF6]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1F3824] leading-tight">
            How the Olive Food<br />Scanner App Works
          </h2>
          <div className="ml-4 flex-shrink-0">
            <Image
              src="/assets/olive/how-it-works-icon.webp"
              alt="Avocado mascot"
              width={80}
              height={80}
              className="object-contain"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 flex flex-col"
            >
              <h3 className="text-lg font-semibold text-[#1F3824] mb-6">
                {step.title}
              </h3>

              {/* Image */}
              <div className="relative w-full rounded-2xl overflow-hidden mb-6 flex-shrink-0" style={{ height: '200px' }}>
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-[#1F3824]/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
