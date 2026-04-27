"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
  {
    title: "Eliminate Harmful Additives",
    description: "Olive identifies dangerous dyes, preservatives, and artificial sweeteners that can impact your health.",
    points: ["Real-time alerts", "Comprehensive database", "Expert-backed insights"],
    image: "/assets/olive/06.png",
    reverse: false,
    chips: ["Dye-Free", "No Preservatives"]
  },
  {
    title: "Protect Your Family's Health",
    description: "Ensure your children are eating the cleanest food possible with our kid-friendly safety scores.",
    points: ["Allergy warnings", "Nutritional balance", "Safe for kids"],
    image: "/assets/olive/17.png",
    reverse: true,
    chips: ["Organic", "Non-GMO"]
  }
];


const HealthBenefits = () => {
  return (
    <section className="bg-olive-green py-24 px-6 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold max-w-xl"
          >
            Health Benefits of Using Olive
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-gray-300"
          >
            <p>Our app provides you with all the information you need to make healthier choices for you and your family.</p>
            <button className="mt-6 px-6 py-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
              Read More
            </button>
          </motion.div>
        </div>

        <div className="space-y-32">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`flex flex-col ${benefit.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-24`}
            >
              <motion.div 
                initial={{ opacity: 0, x: benefit.reverse ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="flex gap-2 mb-6">
                  {benefit.chips.map((chip, i) => (
                    <span key={i} className="px-4 py-1 bg-white/10 rounded-full text-sm font-medium border border-white/10">
                      {chip}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{benefit.title}</h3>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  {benefit.description}
                </p>
                <ul className="space-y-4">
                  {benefit.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="text-gray-200">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 relative"
              >
                <div className="bg-white/5 rounded-[3rem] p-8 md:p-12 backdrop-blur-sm border border-white/10">
                  <Image 
                    src={benefit.image} 
                    alt={benefit.title} 
                    width={500} 
                    height={400} 
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl -z-10"></div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;
