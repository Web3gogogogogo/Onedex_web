import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';

const signals = [
  {
    id: 1,
    token: "BTC",
    type: "BULLISH",
    confidence: 94,
    source: "@BitcoinArchive",
    summary: "Spot ETF inflow reaches all-time high.",
    impact: "High"
  },
  {
    id: 2,
    token: "TRUMP",
    type: "NEUTRAL",
    confidence: 50,
    source: "@Polymarket",
    summary: "Election odds stabilize at 50/50 split.",
    impact: "Medium"
  },
  {
    id: 3,
    token: "SOL",
    type: "BEARISH",
    confidence: 78,
    source: "@WhaleAlert",
    summary: "Large unlock detected from FTX estate.",
    impact: "High"
  }
];

export const AIShowcase = () => {
  const { t } = useLanguage();

  return (
    <section id="signals" className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-sm font-medium mb-6">
            {t.ai.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.ai.title}<br />
            <span className="text-purple-600">{t.ai.subtitle}</span>
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {t.ai.description}
          </p>

          <div className="space-y-4">
            {t.ai.list.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-purple-200/40 blur-[100px] rounded-full" />

          <div className="relative space-y-4">
            {signals.map((signal, i) => (
              <motion.div
                key={signal.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all hover:border-purple-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900 text-lg">{signal.token}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      signal.type === 'BULLISH' ? 'bg-emerald-100 text-emerald-600' :
                      signal.type === 'BEARISH' ? 'bg-red-100 text-red-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {signal.type}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{signal.source}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{signal.summary}</p>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                     <div className="h-1.5 w-24 bg-gray-200 rounded-full overflow-hidden">
                       <div className={`h-full rounded-full ${
                         signal.confidence > 80 ? 'bg-emerald-500' : 'bg-yellow-500'
                       }`} style={{ width: `${signal.confidence}%` }} />
                     </div>
                     <span className="text-xs text-gray-500">{signal.confidence}% {t.ai.conf}</span>
                   </div>
                   <button className="text-xs font-semibold text-purple-600 hover:text-purple-700">
                     {t.ai.trade_now} →
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
