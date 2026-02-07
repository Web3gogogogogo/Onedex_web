import React from 'react';
import { Twitter, Github, Disc } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="font-bold text-white text-lg">O</span>
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">OneDEX</span>
            </div>
            <p className="text-gray-600 max-w-sm mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-black transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-black transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-black transition-colors">
                <Disc className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6">{t.footer.product}</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.markets}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.signals}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.copy}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.referral}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6">{t.footer.resources}</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.docs}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.api}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.community}</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors">{t.footer.links.help}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2026 {t.footer.rights}</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-gray-800 text-sm">{t.footer.privacy}</a>
            <a href="#" className="text-gray-500 hover:text-gray-800 text-sm">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
