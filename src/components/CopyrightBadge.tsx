import React from 'react';
import { ShieldCheck, Lock, Award } from 'lucide-react';

interface CopyrightProps {
  className?: string;
  lang?: 'ar' | 'tr';
}

export default function CopyrightBadge({ className = '', lang = 'ar' }: CopyrightProps) {
  return (
    <div className={`mt-8 pt-4 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[10px] sm:text-[11px] font-sans ${className}`} id="intellectual-property-badge">
      <div className="flex items-center gap-1.5 text-slate-400">
        <Award className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
        <span className="font-bold font-serif leading-relaxed">
          {lang === 'ar' 
            ? 'حقوق النظم وحق الملكية الفكرية والتوثيق الأدبي محفوظة كليّاً للكاتب ومنصة المنام والديوان © ٢٠٢٦' 
            : 'Tüm yazım, edebî mülkiyet ve tescil hakları yazara ve Dîvân ve Menâm platformuna aittir © 2026'}
        </span>
      </div>
      <div className="flex items-center gap-3 text-slate-500 font-medium shrink-0">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-cyan-500/80" />
          {lang === 'ar' ? 'توثيق أدبي معتمد' : 'Onaylı Edebî Tescil'}
        </span>
        <span className="flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-500/80" />
          {lang === 'ar' ? 'محمي رقمياً' : 'Dijital Güvenlik'}
        </span>
      </div>
    </div>
  );
}
