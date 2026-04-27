"use client";

import { motion } from "framer-motion";
import { Apple } from "lucide-react";

const CTAButtons = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-olive-green text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 shadow-xl hover:opacity-90 transition-all"
      >
        <Apple size={20} fill="currentColor" />
        Download for iOS
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-olive-accent-pink/10 text-olive-deep border-2 border-olive-accent-pink/30 px-8 py-4 rounded-full font-bold hover:bg-olive-accent-pink/20 transition-all"
      >
        Join the Olive Community <span className="text-xl">→</span>
      </motion.button>
    </div>

  );
};

export default CTAButtons;
