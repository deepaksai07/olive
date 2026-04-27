"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const FinalCTA = () => {
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-[1.1]">
            Keep your family <br /> safe with Olive
          </h2>
          <p className="text-xl text-gray-500 mb-10 max-w-lg">
            Join over 50,000+ families already using Olive to scan and save their health.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="bg-olive-green text-white px-10 py-4 rounded-full font-bold text-lg w-full sm:w-auto shadow-xl hover:opacity-90 transition-all">
              Join the community
            </button>
            <button className="text-gray-900 font-bold px-8 py-4 w-full sm:w-auto">
              How it works →
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 relative aspect-[4/3] w-full"
        >
          <Image 
            src="/assets/olive/18.png" 
            alt="Family Meal" 
            fill
            className="rounded-[3rem] object-cover shadow-2xl"
          />

          {/* Floating UI Element */}
          <div className="absolute -top-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 hidden lg:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <div className="w-6 h-6 border-4 border-current rounded-full border-t-transparent animate-spin"></div>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Scanning Product...</div>
                <div className="text-xs text-gray-400">99.9% AI Accuracy</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
