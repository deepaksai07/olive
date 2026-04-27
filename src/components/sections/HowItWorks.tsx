"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Scan Food",
    description: "Simply point your camera at any food product barcode to get instant data.",
    image: "/assets/olive/16.png",
  },
  {
    title: "Identify Risks",
    description: "Olive highlights harmful ingredients, additives, and hidden toxins for you.",
    image: "/assets/olive/05.png",
  },
  {
    title: "Discover Alternatives",
    description: "Get smart recommendations for healthier, cleaner alternatives.",
    image: "/assets/olive/08.png",
  }
];


const HowItWorks = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-16"
        >
          How the Olive Food Scanner App Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-square bg-[#f8f9fa] rounded-3xl mb-8 flex items-center justify-center p-8 overflow-hidden">
                <Image 
                  src={step.image} 
                  alt={step.title} 
                  width={300} 
                  height={300} 
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
