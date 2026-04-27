"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PhoneMockup = () => {
  return (
    <div className="relative mt-24 max-w-5xl mx-auto flex justify-center perspective-[1000px]">
      {/* Floating Card Left */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ 
          y: [0, -15, 0],
          opacity: 1 
        }}
        transition={{ 
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.8, delay: 0.5 }
        }}
        className="absolute left-0 top-[20%] -translate-x-1/4 md:-translate-x-1/2 z-30 hidden sm:block"
      >
        <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-white/50 rotate-[-5deg]">
          <div className="relative w-24 h-24 overflow-hidden rounded-xl bg-gray-50">
            <Image 
              src="/assets/olive/08.png" 
              alt="Product Info" 
              fill
              className="object-contain p-2"
            />
          </div>
        </div>
      </motion.div>

      {/* Main Phone Mockup */}
      <motion.div
        initial={{ y: 100, opacity: 0, rotateX: 10 }}
        animate={{ 
          y: [0, -10, 0],
          opacity: 1,
          rotateX: 0
        }}
        transition={{ 
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 1, ease: "easeOut" },
          rotateX: { duration: 1 }
        }}
        className="relative z-20 w-[260px] sm:w-[320px] md:w-[380px] aspect-[9/18.5] bg-[#111] rounded-[2.5rem] sm:rounded-[3.5rem] p-2 sm:p-3 shadow-[0_50px_100px_-20px_rgba(56,102,65,0.3)]"
      >
        <div className="w-full h-full bg-white rounded-[2rem] sm:rounded-[2.8rem] overflow-hidden relative border-[1px] border-white/10">
          {/* Dynamic Island */}
          <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-5 sm:h-7 bg-black rounded-full z-50"></div>

          <Image 
            src="/assets/olive/05.png" 
            alt="Phone UI" 
            fill
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Floating Card Right */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ 
          y: [0, 15, 0],
          opacity: 1 
        }}
        transition={{ 
          y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          opacity: { duration: 0.8, delay: 0.7 }
        }}
        className="absolute right-0 top-[40%] translate-x-1/4 md:translate-x-1/2 z-30 hidden sm:block"
      >
        <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-white/50 rotate-[8deg]">
          <div className="relative w-28 h-28 overflow-hidden rounded-xl bg-gray-50">
            <Image 
              src="/assets/olive/09.png" 
              alt="Healthy Product" 
              fill
              className="object-contain p-2"
            />
          </div>
        </div>
      </motion.div>


      {/* Background Soft Shadow/Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-olive-green/10 blur-[120px] rounded-full -z-10"></div>
    </div>
  );
};


export default PhoneMockup;
