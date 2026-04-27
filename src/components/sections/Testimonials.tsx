"use client";

import Image from "next/image";

const testimonials = [
  {
    quote: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
    name: "Megan L.",
    avatar: "/assets/images/avatars/avatar-4.webp",
    rating: 5,
    position: "top-right",
  },
  {
    quote: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.",
    name: "Lila M.",
    avatar: "/assets/images/avatars/avatar-2.webp",
    rating: 5,
    position: "bottom-left",
  },
  {
    quote: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
    name: "Tina B.",
    avatar: "/assets/images/avatars/avatar-3.webp",
    rating: 5,
    position: "bottom-right",
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-1 mt-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-4 h-4 text-[#FFBA1A]" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-20 px-6 bg-[#F5FAF6] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left: Main Photo + Testimonial */}
          <div className="relative">
            {/* Decorative leaf shapes */}
            <div className="absolute -left-16 top-1/4 w-32 h-48 bg-[#D3EBD8] rounded-[40px] opacity-60 -rotate-12 hidden lg:block" />
            <div className="absolute -left-8 bottom-1/4 w-20 h-32 bg-[#D3EBD8] rounded-[30px] opacity-40 -rotate-6 hidden lg:block" />

            {/* Main Photo */}
            <div className="relative rounded-3xl overflow-hidden w-full aspect-[3/4] max-w-[350px]">
              <Image
                src="/assets/olive/real-family-2.avif"
                alt="Mom with children"
                fill
                className="object-cover grayscale"
              />
            </div>

            {/* Bottom-left testimonial card */}
            <div className="absolute bottom-6 left-0 right-16 bg-white rounded-2xl p-5 shadow-lg">
              <div className="absolute -bottom-4 right-12">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md relative">
                  <Image src={testimonials[1].avatar} alt="Lila" fill className="object-cover" />
                </div>
              </div>
              <p className="text-[#1F3824] text-sm leading-relaxed">
                &ldquo;{testimonials[1].quote}&rdquo;
              </p>
              <p className="text-[#1F3824] font-semibold text-sm mt-2">{testimonials[1].name}</p>
              <Stars count={testimonials[1].rating} />
            </div>
          </div>

          {/* Right: Title + Reviews */}
          <div className="relative">
            {/* Top-right testimonial card */}
            <div className="bg-white rounded-2xl p-5 shadow-lg mb-8 relative">
              <div className="absolute -right-4 -top-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md relative">
                  <Image src={testimonials[0].avatar} alt="Megan" fill className="object-cover" />
                </div>
              </div>
              <p className="text-[#1F3824] text-sm leading-relaxed">
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>
              <p className="text-[#1F3824] font-semibold text-sm mt-2">{testimonials[0].name}</p>
              <Stars count={testimonials[0].rating} />
            </div>

            {/* Section Title */}
            <div className="mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-[#1F3824] leading-tight">
                Real Mothers<br />Real Results
              </h2>
              <a href="#" className="text-[#1F3824]/60 text-sm mt-3 inline-flex items-center gap-1 hover:text-[#386641] transition-colors">
                read all 3,147+ reviews →
              </a>
            </div>

            {/* Third testimonial card */}
            <div className="bg-white rounded-2xl p-5 shadow-lg relative ml-6">
              <div className="absolute -left-5 top-1/2 -translate-y-1/2">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md relative">
                  <Image src={testimonials[2].avatar} alt="Tina" fill className="object-cover" />
                </div>
              </div>
              <div>
                <p className="text-[#1F3824] text-sm leading-relaxed">
                  &ldquo;{testimonials[2].quote}&rdquo;
                </p>
                <p className="text-[#1F3824] font-semibold text-sm mt-2">{testimonials[2].name}</p>
                <Stars count={testimonials[2].rating} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
