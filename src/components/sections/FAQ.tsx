"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the Food Scanner App and how does it work?",
    answer: "Olive is an AI-powered food scanner app that helps you identify harmful ingredients in grocery products. Simply scan a barcode and Olive instantly analyzes the product's ingredients against our comprehensive database, giving you a health score and detailed breakdown."
  },
  {
    question: "How does Olive ensure the accuracy of the Food Scanner App results?",
    answer: "Our data is verified by registered holistic health experts and cross-referenced with certified lab-testing data. We continuously update our database with the latest nutritional research and food safety guidelines to ensure you always get the most accurate information."
  },
  {
    question: "Which products can I scan with the Food Scanner App?",
    answer: "Olive works with virtually any packaged food product that has a standard barcode. Our database includes over 1 million products from major retailers including Whole Foods, Walmart, Target, and thousands of local grocery stores worldwide."
  },
  {
    question: "Can the Food Scanner App be customized to my family's dietary needs?",
    answer: "Yes! You can set up personalized profiles for each family member, including specific allergen alerts, dietary preferences (vegan, gluten-free, etc.), and health goals. Olive will then tailor its recommendations and alerts specifically for your family."
  },
  {
    question: "Is my data secure when I use the Olive?",
    answer: "Absolutely. We take your privacy seriously. All personal data is encrypted using industry-standard protocols. We never sell your data to third parties and you have full control over what information is shared within the app."
  },
  {
    question: "When will the Android version of the Food Scanner App be available?",
    answer: "We are currently in active development of the Android version and plan to launch in the coming months. Sign up for our newsletter to be among the first to know when it's available."
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-6 bg-[#FFF9EB]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F3824] leading-tight">
              Frequently Asked<br />Questions by Parents
            </h2>
            <div className="flex-shrink-0">
              <Image
                src="/assets/olive/03.png"
                alt="Olive mascot"
                width={80}
                height={80}
                className="object-contain"
              />
            </div>
          </div>
          <button className="bg-[#253612] text-white px-8 py-3.5 rounded-full font-medium text-[16px] flex items-center gap-2.5 mx-auto hover:bg-[#1F3824] transition-colors">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download for iOS
          </button>
        </div>

        {/* FAQ Items */}
        <div className="rounded-3xl overflow-hidden bg-[#FFF9EB]">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border-b border-[#1F3824]/10 ${index === faqs.length - 1 ? "border-b-0" : ""}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-black/[0.02] transition-colors"
              >
                <span className="text-base font-medium text-[#1F3824] pr-4">{faq.question}</span>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#253612] flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus size={16} className="text-white" />
                  ) : (
                    <Plus size={16} className="text-white" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-[#1F3824]/60 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
