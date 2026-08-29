import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsBanner from '../components/StatsBanner';
import ArtisanGrid from '../components/ArtisanGrid';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F0EB] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsBanner />
        <ArtisanGrid />
        <FeaturesSection />
        <HowItWorks />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
