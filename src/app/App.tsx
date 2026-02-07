import React from 'react';
import { LandingPage } from '@/app/pages/LandingPage';
import { LanguageProvider } from '@/app/context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-cyan-500/20">
        <LandingPage />
      </div>
    </LanguageProvider>
  );
}
