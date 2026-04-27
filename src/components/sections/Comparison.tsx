"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const features = [
  { name: "Real-time scanning", olive: true, others: true },
  { name: "Comprehensive data", olive: true, others: false },
  { name: "AI accuracy", olive: true, others: false },
  { name: "Ingredient transparency", olive: true, others: true },
  { name: "Personalized alerts", olive: true, others: false },
];

const Comparison = () => {
  return (
    <section className="bg-olive-green py-24 px-6 text-white overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Olive Food Scanner App <br /> vs. The Rest</h2>
          <button className="bg-white text-olive-green px-6 py-2 rounded-full font-bold text-sm">
            READ MORE
          </button>
        </motion.div>

        <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 py-8 px-6 md:px-12 border-b border-white/10 bg-white/5">
            <div className="text-left font-bold text-gray-400">FEATURES</div>
            <div className="flex justify-center">
              <span className="bg-white/10 px-4 py-1 rounded-full text-sm font-bold text-white border border-white/20">OLIVE</span>
            </div>
            <div className="text-gray-400 font-bold">OTHERS</div>
          </div>

          <div className="divide-y divide-white/5">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid grid-cols-3 py-6 px-6 md:px-12 items-center"
              >
                <div className="text-left font-medium text-gray-200">{feature.name}</div>
                <div className="flex justify-center">
                  {feature.olive ? (
                    <div className="w-8 h-8 rounded-full bg-olive-green/40 flex items-center justify-center border border-white/20">
                      <Check size={18} className="text-white" />
                    </div>
                  ) : (
                    <X size={18} className="text-gray-500" />
                  )}
                </div>
                <div className="flex justify-center">
                  {feature.others ? (
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      <Check size={18} className="text-gray-400" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                      <X size={18} className="text-red-500" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full -z-10"></div>
    </section>
  );
};

export default Comparison;
