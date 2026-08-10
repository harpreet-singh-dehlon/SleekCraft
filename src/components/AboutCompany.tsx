import React from 'react';
import { ShieldCheck, Award, Factory, Users, Sparkles } from 'lucide-react';

export const AboutCompany: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
                alt="SleekCraft Factory & Showroom"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
              
              {/* Overlay Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 shadow-xl">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-black text-amber-400">15+</p>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">Years of Craft</p>
                  </div>
                  <div className="border-x border-slate-800">
                    <p className="text-2xl font-black text-amber-400">50K+</p>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">Homes Transformed</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-amber-400">100%</p>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">BWR Marine Ply</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-500/10 rounded-2xl -z-10 border border-amber-500/20" />
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              About SleekCraft
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Pioneering European Elegance with German Robotic Precision.
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Founded in 2011, SleekCraft has evolved into an international leader in modular kitchen architecture and smart home interior cabinetry. We blend timeless Italian design with automated German manufacturing techniques to produce kitchens that withstand climate variations, heavy daily cooking, and moisture.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every kitchen cabinet is engineered in our zero-emission 150,000 sq. ft. automated robotic facility, ensuring micrometer precision, waterproof edge-banding, and seamless soft-close drawer movements.
            </p>

            {/* Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 flex-shrink-0">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Automated Production</h4>
                  <p className="text-xs text-slate-400 mt-1">German Homag CNC machines for zero-gap edge banding.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Boiling Water Resistant</h4>
                  <p className="text-xs text-slate-400 mt-1">72-Hour BWR marine grade plywood core guarantee.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
