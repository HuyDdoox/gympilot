import React from 'react';
import {
  HeroSection,
  ServicesSection,
  HomePlansSection,
  AmenitiesSection,
  ArticlesSection,
} from '../home/components';
import {
  FeaturedClassesSection,
  MemberTestimonials,
  FinalCTA,
} from './components';

export const MemberDashboardPage: React.FC = () => {
  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 pb-16">
      {/* Main Container - Constrained Width for High-End Desktop (1440px / 1366px / 1600px - 1920px) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-4 sm:pt-6 space-y-12 sm:space-y-16">
        {/* A. Hero Section: 2 Columns on Desktop (Marketing Copy + High-Res Real Gym Photography) */}
        <HeroSection />

        {/* B. Services Section: 5 Core Fitness Disciplines (Gym, Yoga, Pilates, HIIT, PT 1:1) */}
        <ServicesSection />

        {/* C. Featured Classes Section: Group Classes Multi-column Grid */}
        <FeaturedClassesSection />

        {/* D. Membership Plans Section: Filtered Groups & Active Highlight */}
        <HomePlansSection />

        {/* E. Amenities & Experience: Modern Boutique Gym Space, Sauna & Steam Bath */}
        <AmenitiesSection />

        {/* F. Articles & Lifestyle: Fitness Articles with Snap-Scroll Carousel */}
        <ArticlesSection />

        {/* G. Member Testimonials: Horizontal Carousel with Navigation & Indicators */}
        <MemberTestimonials />

        {/* H. Final Motivational Call To Action */}
        <FinalCTA />
      </div>
    </div>
  );
};

export default MemberDashboardPage;
