"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ImageCTA = () => {
  return (
    <section className="py-24 px-6 bg-[#fdfcf7]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto h-[600px] relative rounded-[3rem] overflow-hidden shadow-2xl group"
      >
        <Image 
          src="/assets/olive/02.png" 
          alt="Protect Your Family" 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-end pb-20 px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 max-w-3xl leading-tight">
            Protect Your Family From <br /> Hidden Toxins
          </h2>
          <button className="bg-white text-olive-green px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
            Download the App Now
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default ImageCTA;
