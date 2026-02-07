import React from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';

export const CallToAction = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 mb-8">
          <Gift className="w-4 h-4" />
          <span className="font-medium">{t.cta.badge}</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
          {t.cta.title} <span className="text-cyan-600">{t.cta.subtitle}</span>
        </h2>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          {t.cta.description}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-black text-white font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg">
            {t.cta.ios} <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 text-gray-900 font-bold rounded-xl hover:bg-gray-50 transition-colors">
            {t.cta.android}
          </button>
        </div>
      </div>
    </section>
  );
};
