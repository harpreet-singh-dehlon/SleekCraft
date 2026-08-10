import React from 'react';
import { Star, Quote, CheckCircle2, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/kitchenData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Real Customer Stories</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Loved by 50,000+ Homeowners & Designers</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Read verified customer reviews from villas, luxury apartments, and architectural renovations.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col justify-between relative shadow-xl"
            >
              <Quote className="w-10 h-10 text-slate-800 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-4">
                {/* Kitchen Thumbnail */}
                <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-800">
                  <img
                    src={t.kitchenImage}
                    alt={t.kitchenModel}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-slate-950/90 text-amber-300 text-[10px] px-2 py-0.5 rounded font-mono border border-slate-800">
                    Model: {t.kitchenModel}
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 mt-6 border-t border-slate-800/80 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-amber-400"
                />
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    {t.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  </h4>
                  <p className="text-[10px] text-slate-400">{t.role} • {t.location}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
