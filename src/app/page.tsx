import Navbar from "@/components/Navbar";
import TrustBadge from "@/components/TrustBadge";
import CTAButtons from "@/components/CTAButtons";
import PhoneMockup from "@/components/PhoneMockup";
import HowItWorks from "@/components/sections/HowItWorks";
import HealthBenefits from "@/components/sections/HealthBenefits";
import Testimonials from "@/components/sections/Testimonials";
import Comparison from "@/components/sections/Comparison";
import Pricing from "@/components/sections/Pricing";
import ImageCTA from "@/components/sections/ImageCTA";
import FinalCTA from "@/components/sections/FinalCTA";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5FAF6]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-14 pb-0 px-6 bg-[#F5FAF6]">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Badge */}
          <div className="mb-8">
            <TrustBadge />
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-[#1F3824] mb-6 leading-[1.1] tracking-tight">
            The Safest Way to<br />Shop for Groceries
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-[#1F3824]/60 max-w-xl mx-auto leading-relaxed">
            Use the Olive Food Scanner App to Instantly Eliminate<br />
            Harmful Ingredients from Your Family&apos;s Diet and Get<br />
            Expert-Backed Food Insights
          </p>

          {/* CTA */}
          <CTAButtons />

          {/* Phone Mockup */}
          <PhoneMockup />
        </div>
      </section>

      {/* Sections */}
      <HowItWorks />
      <HealthBenefits />
      <Testimonials />
      <Comparison />
      <Pricing />
      <ImageCTA />
      <FinalCTA />
      <FAQ />
      <Footer />
    </main>
  );
}
