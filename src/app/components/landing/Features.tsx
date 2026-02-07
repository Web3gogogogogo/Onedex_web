import React from 'react';
import { Wallet, Brain, Users, Globe } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';

export const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Wallet,
      title: t.features.cards.one_app.title,
      desc: t.features.cards.one_app.desc,
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Brain,
      title: t.features.cards.ai.title,
      desc: t.features.cards.ai.desc,
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Users,
      title: t.features.cards.copy.title,
      desc: t.features.cards.copy.desc,
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      icon: Globe,
      title: t.features.cards.liquidity.title,
      desc: t.features.cards.liquidity.desc,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.features.title}<br />
            <span className="text-gray-400">{t.features.subtitle}</span>
          </h2>
          <p className="text-gray-600 text-lg">
            {t.features.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
