import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/app/context/LanguageContext';

const events = [
  { type: 'AI_SIGNAL', source: 'Twitter', content: 'Elon Musk posted about DOGE', sentiment: 'BULLISH', confidence: '92%' },
  { type: 'TRADE', exchange: 'HL', pair: 'BTC-USD', price: '98,420.50', side: 'BUY', size: '1.2' },
  { type: 'PREDICTION', exchange: 'PM', market: 'Fed Rate Cut in March?', outcome: 'YES', prob: '65%' },
  { type: 'TRADE', exchange: 'HL', pair: 'ETH-USD', price: '2,850.10', side: 'SELL', size: '15.0' },
  { type: 'AI_SIGNAL', source: 'News', content: 'SEC approves new ETF', sentiment: 'BULLISH', confidence: '88%' },
];

export const TerminalAnimation = () => {
  const [lines, setLines] = useState<any[]>([]);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      const newEvent = events[Math.floor(Math.random() * events.length)];
      setLines((prev) => [
        { ...newEvent, id: Date.now() + Math.random() },
        ...prev.slice(0, 6),
      ]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xl font-mono text-xs md:text-sm">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-gray-100 bg-gray-50">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-gray-400 text-xs">onedex-terminal — zsh</span>
      </div>
      <div className="p-4 h-[300px] overflow-hidden flex flex-col justify-end bg-white">
        {lines.map((line) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-2 border-l-2 pl-3 py-1"
            style={{
              borderColor: line.sentiment === 'BULLISH' || line.side === 'BUY' ? '#10b981' : 
                          line.sentiment === 'BEARISH' || line.side === 'SELL' ? '#ef4444' : '#3b82f6'
            }}
          >
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                line.exchange === 'HL' ? 'bg-cyan-100 text-cyan-700' :
                line.exchange === 'PM' ? 'bg-purple-100 text-purple-700' :
                'bg-emerald-100 text-emerald-700'
              }`}>
                {line.exchange || 'AI'}
              </span>
              <span className="text-gray-400">{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="text-gray-800 font-medium">
              {line.content || `${line.pair || line.market} @ ${line.price || line.outcome}`}
            </div>
            {line.confidence && (
              <div className="text-emerald-600 text-[10px]">{t.terminal.confidence}: {line.confidence}</div>
            )}
          </motion.div>
        ))}
        <div className="animate-pulse text-gray-400">_</div>
      </div>
    </div>
  );
};
