import React from 'react';
import { Home, Smile, MapPin, Award, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/kitchenData';

export const Statistics: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Home: <Home className="w-6 h-6 text-amber-400" />,
    Smile: <Smile className="w-6 h-6 text-amber-400" />,
    MapPin: <MapPin className="w-6 h-6 text-amber-400" />,
    Award: <Award className="w-6 h-6 text-amber-400" />
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-amber-500/30 text-center transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                {iconMap[item.icon] || <Award className="w-6 h-6 text-amber-400" />}
              </div>
              <p className="text-3xl sm:text-4xl font-black text-white tracking-tight">{item.value}</p>
              <p className="text-xs text-slate-400 font-medium mt-1">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
