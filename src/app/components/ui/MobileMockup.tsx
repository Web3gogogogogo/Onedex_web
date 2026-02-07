import React from 'react';
import { TerminalAnimation } from '@/app/components/ui/TerminalAnimation';
import { useLanguage } from '@/app/context/LanguageContext';

export const MobileMockup = () => {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto border-gray-300 bg-gray-200 border-[8px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl flex flex-col overflow-hidden">
      {/* Side Buttons */}
      <div className="h-[32px] w-[3px] bg-gray-300 absolute -left-[10px] top-[72px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-300 absolute -left-[10px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-300 absolute -left-[10px] top-[178px] rounded-l-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-300 absolute -right-[10px] top-[142px] rounded-r-lg"></div>
      
      {/* Notch */}
      <div className="absolute top-0 w-full flex justify-center z-20">
        <div className="h-[24px] w-[120px] bg-black rounded-b-2xl"></div>
      </div>

      {/* Screen Content */}
      <div className="flex-1 bg-gray-50 overflow-hidden relative w-full h-full pt-8">
        {/* Status Bar */}
        <div className="px-6 flex justify-between items-center text-[10px] text-black font-medium mb-4">
            <span>9:41</span>
            <div className="flex gap-1">
                <div className="w-3 h-3 bg-black rounded-full opacity-20"></div>
                <div className="w-3 h-3 bg-black rounded-full opacity-20"></div>
                <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
        </div>

        {/* App Header */}
        <div className="px-4 mb-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xs">O</div>
                <span className="font-bold text-gray-900 text-sm">OneDEX</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
        </div>

        {/* Balance Card */}
        <div className="mx-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm mb-4">
            <div className="text-gray-500 text-xs mb-1">{t.mobile.balance}</div>
            <div className="text-2xl font-bold text-gray-900">$24,592.31</div>
            <div className="text-emerald-500 text-xs flex items-center gap-1 mt-1">
                <span>+12.5%</span>
                <span className="text-gray-400">{t.mobile.today}</span>
            </div>
        </div>

        {/* Terminal / Feed Area */}
        <div className="px-2">
            <div className="text-xs font-bold text-gray-400 mb-2 px-2">{t.mobile.live_signals}</div>
            <div className="scale-[0.85] origin-top -ml-2 w-[115%]">
                <TerminalAnimation />
            </div>
        </div>
        
        {/* Bottom Nav */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around px-4 pb-2 z-10">
             <div className="w-6 h-6 rounded bg-black/5"></div>
             <div className="w-6 h-6 rounded bg-black/5"></div>
             <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg shadow-lg">+</div>
             <div className="w-6 h-6 rounded bg-black/5"></div>
             <div className="w-6 h-6 rounded bg-black/5"></div>
        </div>
      </div>
    </div>
  );
};
