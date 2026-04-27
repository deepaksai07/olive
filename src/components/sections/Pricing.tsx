"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic Plan",
    price: "$0",
    period: "/month",
    description: "Perfect for getting started with healthy eating.",
    features: ["Barcode scanning", "Safety scores", "Basic ingredient info", "Community access"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Premium Plan",
    price: "$9.99",
    period: "/month",
    description: "Advanced insights for the ultimate healthy family.",
    features: ["Everything in Basic", "AI alternatives", "Allergy deep-dives", "Ad-free experience", "Expert consultations"],
    cta: "Go Premium",
    popular: true,
  }
];

const Pricing = () => {
  return (
    <section className="py-32 px-6 bg-[#fdfcf7] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Healthy Choices Honest Pricing
          </motion.h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Choose the plan that fits your family&apos;s needs. No hidden fees, just pure health data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`p-10 rounded-[2.5rem] border ${plan.popular ? 'bg-olive-green text-white border-olive-green shadow-2xl' : 'bg-white text-gray-900 border-gray-100 shadow-xl'}`}
            >
              <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className={plan.popular ? 'text-gray-300' : 'text-gray-400'}>{plan.period}</span>
              </div>
              <p className={`mb-8 leading-relaxed ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                {plan.description}
              </p>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check size={18} className={plan.popular ? 'text-white' : 'text-olive-green'} />
                    <span className={plan.popular ? 'text-gray-200' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.popular ? 'bg-white text-olive-green hover:bg-gray-100' : 'bg-olive-green text-white hover:opacity-90'}`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Background Icon (Olive) */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 opacity-[0.03] -z-0 pointer-events-none">
         {/* Placeholder for a large stylized olive icon */}
         <div className="w-full h-full border-[60px] border-olive-green rounded-full"></div>
      </div>
    </section>
  );
};

export default Pricing;
