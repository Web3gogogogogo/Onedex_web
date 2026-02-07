import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, TrendingUp } from 'lucide-react';
import { MobileMockup } from '@/app/components/ui/MobileMockup';
import { useLanguage } from '@/app/context/LanguageContext';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-center lg:text-left pt-10 lg:pt-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-sm font-medium text-cyan-700">{t.hero.badge}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
            {t.hero.title_prefix}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">
              {t.hero.title_highlight}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed mx-auto lg:mx-0">
            {t.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-black text-white font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg">
              {t.hero.download} <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-gray-100 border border-gray-200 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
              {t.hero.waitlist}
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-600" />
              <span>{t.hero.platform}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-600" />
              <span>{t.hero.gas}</span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:flex justify-center"
        >
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan-200/40 to-purple-200/40 blur-[80px] rounded-full" />
          
          <div className="relative transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
             <MobileMockup />
             
             {/* Floating Notification 1 */}
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1, duration: 0.5 }}
               className="absolute -right-12 top-24 p-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl shadow-xl max-w-[200px] z-30"
             >
               <div className="flex gap-3 items-center">
                 <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center">
                   <Zap className="w-4 h-4 text-cyan-600" />
                 </div>
                 <div>
                   <div className="text-[10px] text-gray-500">{t.mobile.alert}</div>
                   <div className="text-xs font-bold text-gray-900">Trump Win Odds ↑ 5%</div>
                 </div>
               </div>
             </motion.div>

             {/* Floating Notification 2 */}
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1.2, duration: 0.5 }}
               className="absolute -left-8 bottom-32 p-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl shadow-xl max-w-[200px] z-30"
             >
               <div className="flex gap-3 items-center">
                 <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                   <TrendingUp className="w-4 h-4 text-purple-600" />
                 </div>
                 <div>
                   <div className="text-[10px] text-gray-500">{t.mobile.order_filled}</div>
                   <div className="text-xs font-bold text-gray-900">Long BTC @ $98k</div>
                 </div>
               </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
