import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Play, Calculator, Award, Compass } from 'lucide-react';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenEstimator: () => void;
  onBookConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCatalog,
  onOpenEstimator,
  onBookConsultation
}) => {
  const [activeLayoutPreview, setActiveLayoutPreview] = useState<'island' | 'lshape' | 'ushape' | 'parallel'>('island');

  const previews = {
    island: {
      title: 'Nordik Zenith Waterfall Island',
      subtitle: 'Sleek matte handleless Gola system with integrated dining overhang',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80',
      tag: 'Bestseller 2026'
    },
    lshape: {
      title: 'Tuscan Matte L-Shape Corner Solution',
      subtitle: 'Maximizes wall real estate with smart corner carousel pullouts',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      tag: 'Ideal for Medium Spaces'
    },
    ushape: {
      title: 'Royal Heritage Wood U-Shape Studio',
      subtitle: '3-sided culinary workstation with dual prep counters & showcase glass',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80',
      tag: 'Max Storage Capacity'
    },
    parallel: {
      title: 'Urban Parallel Precision Corridor',
      subtitle: 'Dual counter efficiency designed for contemporary apartment layouts',
      image: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1600&q=80',
      tag: 'Golden Triangle Workstation'
    }
  };

  const currentPreview = previews[activeLayoutPreview];

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-slate-950 text-white overflow-hidden">
      {/* Subtle Background Glow & Pattern */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Next-Gen German Engineered Modular Kitchens</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 font-serif italic">Luxurious</span>, Ergonomic Modular Kitchens.
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Transform your culinary space with precision German hardware, 100% waterproof BWR marine plywood, and custom handleless finishes. Designed for 10-year durability.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Modular Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenEstimator}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700/80 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Calculate Kitchen Price</span>
              </button>
            </div>

            {/* Trust Points */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span>10-Year Guarantee</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Compass className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span>Free 3D VR Consultation</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start col-span-2 sm:col-span-1">
                <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span>45-Day Express Delivery</span>
              </div>
            </div>

          </div>

          {/* Right Preview Interactive Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl p-2 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-800 shadow-2xl">
              
              {/* Interactive Layout Tabs */}
              <div className="flex items-center justify-between p-2 mb-2 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-semibold overflow-x-auto">
                <span className="text-slate-400 px-2 uppercase font-mono text-[10px]">Select Layout:</span>
                <div className="flex items-center gap-1">
                  {(['island', 'lshape', 'ushape', 'parallel'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveLayoutPreview(key)}
                      className={`px-3 py-1.5 rounded-lg transition-all capitalize whitespace-nowrap ${
                        activeLayoutPreview === key
                          ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {key === 'lshape' ? 'L-Shape' : key === 'ushape' ? 'U-Shape' : key}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Image Banner with Tag */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden group">
                <img
                  src={currentPreview.image}
                  alt={currentPreview.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs px-3 py-1 rounded-full font-semibold">
                  {currentPreview.tag}
                </div>

                {/* Bottom Details Box */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">{currentPreview.title}</h3>
                      <p className="text-xs text-slate-300 mt-1">{currentPreview.subtitle}</p>
                    </div>
                    <button
                      onClick={onBookConsultation}
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-colors whitespace-nowrap"
                    >
                      <span>Book VR Tour</span>
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Quick Spec Counter Row */}
              <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800 text-center">
                <div className="p-2 bg-slate-950/60 rounded-lg">
                  <p className="text-xs font-bold text-amber-400">German Hardware</p>
                  <p className="text-[10px] text-slate-400">Blum Soft-Close</p>
                </div>
                <div className="p-2 bg-slate-950/60 rounded-lg">
                  <p className="text-xs font-bold text-amber-400">100% BWR Marine</p>
                  <p className="text-[10px] text-slate-400">Waterproof Core</p>
                </div>
                <div className="p-2 bg-slate-950/60 rounded-lg">
                  <p className="text-xs font-bold text-amber-400">Zero Delamination</p>
                  <p className="text-[10px] text-slate-400">10-Year Warranty</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
