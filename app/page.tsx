import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedPortfolioSection from '@/components/home/FeaturedPortfolioSection';
import RetouchingComparisonSection from '@/components/home/RetouchingComparisonSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import ProcessSection from '@/components/home/ProcessSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BookingCtaSection from '@/components/home/BookingCtaSection';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#101010]">
      {/* Section 1: Hero Banner */}
      <HeroSection />

      {/* Section 2: About Our Studio */}
      <AboutSection />

      {/* Section 3: Photography Categories (with Expanding Accordion & Grid Views) */}
      <CategoriesSection />

      {/* Section 4: Featured Portfolio (with Masonry, Editorial Lookbook, and Filmstrip Views) */}
      <FeaturedPortfolioSection />

      {/* Section 5: Signature Before & After Fine-Art Color Grading Slider */}
      <RetouchingComparisonSection />

      {/* Section 6: Why Choose Us */}
      <WhyChooseUsSection />

      {/* Section 7: Our Photography Process */}
      <ProcessSection />

      {/* Section 8: Client Testimonials */}
      <TestimonialsSection />

      {/* Section 9: Booking CTA with Cinematic Video */}
      <BookingCtaSection />
    </div>
  );
}
