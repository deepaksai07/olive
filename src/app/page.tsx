import Navbar from "@/components/Navbar";
import TrustBadge from "@/components/TrustBadge";
import CTAButtons from "@/components/CTAButtons";
import PhoneMockup from "@/components/PhoneMockup";
import HowItWorks from "@/components/sections/HowItWorks";
import HealthBenefits from "@/components/sections/HealthBenefits";
import Comparison from "@/components/sections/Comparison";
import Pricing from "@/components/sections/Pricing";
import ImageCTA from "@/components/sections/ImageCTA";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fdfcf7] selection:bg-olive-green selection:text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-16 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Section */}
          <div className="mb-12">
            <TrustBadge />
          </div>

          {/* Hero Content */}
          <h1 className="text-5xl md:text-7xl font-fraunces font-black tracking-tight text-[#171717] mb-8 leading-[1.1]">
            The Safest Way to <br className="hidden md:block" /> Shop for Groceries
          </h1>

          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
            Use the Olive Food Scanner App to Instantly Eliminate <br className="hidden md:block" />
            Harmful Ingredients from Your Family&apos;s Diet and Get <br className="hidden md:block" />
            Expert-Backed Food Insights
          </p>

          <CTAButtons />
          
          {/* Phone Mockup Section */}
          <PhoneMockup />
        </div>
      </section>

      {/* Other Sections */}
      <HowItWorks />
      <HealthBenefits />
      <Comparison />
      <Pricing />
      <ImageCTA />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

