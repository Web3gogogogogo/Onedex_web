import React from 'react';
import { Navbar } from '@/app/components/layout/Navbar';
import { Hero } from '@/app/components/landing/Hero';
import { Features } from '@/app/components/landing/Features';
import { AIShowcase } from '@/app/components/landing/AIShowcase';
import { CopyTrading } from '@/app/components/landing/CopyTrading';
import { CallToAction } from '@/app/components/landing/CallToAction';
import { Footer } from '@/app/components/layout/Footer';

export const LandingPage = () => {
  return (
    <div className="bg-white min-h-screen text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <AIShowcase />
      <CopyTrading />
      <CallToAction />
      <Footer />
    </div>
  );
};
