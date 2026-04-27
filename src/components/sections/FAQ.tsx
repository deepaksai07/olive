"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How accurate is the scanner?",
    answer: "Our scanner uses advanced AI and a database of over 1 million products with 99.9% accuracy. We verify data against official brand reports."
  },
  {
    question: "Can I use Olive for my kids' allergies?",
    answer: "Absolutely. You can set up family profiles and get instant alerts for any allergens specific to your children's needs."
  },
  {
    question: "Is the premium plan worth it?",
    answer: "If you want deep-dives into ingredients and AI-powered healthy alternatives, the premium plan is designed for you."
  },
  {
    question: "Which stores does Olive support?",
    answer: "Olive works at almost any grocery store globally that uses standard barcodes, including Whole Foods, Walmart, and local markets."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 bg-[#fefcf8]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Frequently Asked Questions <br /> by Parents
          </motion.h2>
          <button className="bg-olive-green text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide">
            READ MORE
          </button>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-8 flex items-center justify-between text-left group"
              >
                <span className="text-xl font-bold text-gray-900 group-hover:text-olive-green transition-colors">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIndex === index ? 'bg-olive-green text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8 text-gray-500 leading-relaxed text-lg">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
