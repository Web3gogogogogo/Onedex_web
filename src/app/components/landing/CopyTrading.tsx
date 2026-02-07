import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useLanguage } from '@/app/context/LanguageContext';

const traders = [
  { name: "Satoshi_Naka", profit: "+412%", risk: "Low", followers: "12.4k" },
  { name: "Vitalik_Official", profit: "+289%", risk: "Medium", followers: "8.1k" },
  { name: "GigaChad_Trades", profit: "+850%", risk: "High", followers: "24.2k" },
];

export const CopyTrading = () => {
  const { t } = useLanguage();

  return (
    <section id="strategy" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
          {t.copy.title} <span className="text-cyan-600">{t.copy.subtitle}</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t.copy.description}
        </p>
      </div>

      <div className="container mx-auto px-6 flex justify-center">
        <div className="w-full max-w-4xl relative">
          {/* Decorative Elements */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-24 h-64 bg-cyan-200/40 blur-3xl rounded-full" />
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-24 h-64 bg-emerald-200/40 blur-3xl rounded-full" />

          <div className="grid md:grid-cols-3 gap-6">
            {traders.map((trader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-cyan-300 transition-all hover:-translate-y-2 shadow-sm hover:shadow-lg"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden border border-gray-100">
                    <ImageWithFallback 
                        src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${trader.name}`} 
                        alt={trader.name}
                        className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-gray-900 font-bold">{trader.name}</h4>
                    <span className="text-xs text-gray-500">{trader.followers} {t.copy.copiers}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{t.copy.roi}</span>
                    <span className="text-emerald-600 font-bold">{trader.profit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{t.copy.risk}</span>
                    <span className={`text-sm font-medium ${
                      trader.risk === 'High' ? 'text-red-500' : 'text-emerald-600'
                    }`}>{trader.risk}</span>
                  </div>
                </div>

                <button className="w-full mt-6 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-900 text-sm font-medium border border-gray-200 transition-colors">
                  {t.copy.copy_btn} {trader.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
