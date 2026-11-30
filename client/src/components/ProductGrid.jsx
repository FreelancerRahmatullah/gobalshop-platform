import React from 'react';
import HomeServicesSection from './home/HomeServicesSection';
import HomeDigitalSection from './home/HomeDigitalSection';
import HomeTrustBanner from './home/HomeTrustBanner';

export default function ProductGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-16">
      <HomeServicesSection />
      <HomeDigitalSection />
      <HomeTrustBanner />
    </div>
  );
}
