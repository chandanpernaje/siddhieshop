import React from 'react';
import { ShieldCheck, Award, Zap, CheckCircle2 } from 'lucide-react';

export default function TrustStrip() {
  const items = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#C9252C]" />,
      iconBg: 'bg-red-50 border-red-100',
      title: '33+ Years Engineering Expertise',
      desc: 'End-to-end industrial electrical, automation & switchgear solutions.'
    },
    {
      icon: <Award className="w-5 h-5 text-amber-600" />,
      iconBg: 'bg-amber-50 border-amber-100',
      title: 'Authorized Multi-Brand Stockist',
      desc: 'Authorized stockist for Lapp, Eaton, Partex, Mennekes & global OEMs.'
    },
    {
      icon: <Zap className="w-5 h-5 text-[#FF5900]" />,
      iconBg: 'bg-orange-50 border-orange-100',
      title: 'Ready Stock & Fast Delivery',
      desc: 'Extensive cable inventory with quick dispatch across India.'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50 border-emerald-100',
      title: '100% Genuine OEM Products',
      desc: 'Authentic products with manufacturer-backed quality assurance.'
    }
  ];

  return (
    <div className="w-full px-3 sm:px-6 md:px-8 py-0">
      <div className="bg-white rounded-xl border border-gray-200/90 shadow-2xs overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-3.5 py-2.5 sm:py-3 hover:bg-[#FAF8F5]/80 transition-colors duration-200 group"
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${item.iconBg} transition-transform duration-200 group-hover:scale-105`}
              >
                {item.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="text-xs font-extrabold text-slate-900 leading-snug group-hover:text-[#C9252C] transition-colors truncate">
                  {item.title}
                </h4>
                <p className="text-[10.5px] sm:text-[11px] text-slate-600 font-medium leading-snug mt-0.5 line-clamp-1 sm:line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
