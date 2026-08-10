import React from 'react';
import { ShieldCheck, Flame, Clock, Award, CheckCircle2, Zap, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: '100% BWR Marine Grade Plywood',
      description: 'Tested under 72-hour boiling water immersion. Zero swelling, zero delamination, and 100% termite proof.'
    },
    {
      icon: Zap,
      title: 'German Soft-Close Fittings',
      description: 'Powered by Blum and Grass hardware systems rated for over 200,000 door open/close operational cycles.'
    },
    {
      icon: Clock,
      title: '45-Day Express Guarantee',
      description: 'Pre-engineered in our automated factory for rapid 3 to 5-day onsite assembly with zero messy civil work.'
    },
    {
      icon: Award,
      title: '10-Year Unconditional Warranty',
      description: 'Full structural warranty covering cabinet frames, hinges, drawer runners, and lamination integrity.'
    },
    {
      icon: Flame,
      title: 'Anti-Scratch & Heat Resistant',
      description: 'Nano-tech acrylic & PU lacquer surfaces withstand hot pots up to 180°C and daily knife scuffs.'
    },
    {
      icon: Sparkles,
      title: 'Transparent Itemized Pricing',
      description: 'Every screw, runner, cabinet box, and countertop square foot is itemized before order confirmation.'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-950 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Uncompromising Precision</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Why Homeowners & Architects Choose SleekCraft</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Engineered to outlast standard carpenter kitchens by decades.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Comparison Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700/80 shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-6 text-center">
            SleekCraft Modular Factory vs Traditional Carpenter Kitchens
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            
            {/* SleekCraft Side */}
            <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-2 font-bold text-amber-400 text-base">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
                <span>SleekCraft Modular Factory Standard</span>
              </div>
              <ul className="space-y-2 text-slate-200 text-xs">
                <li className="flex items-center gap-2">✓ 100% BWR Marine Grade Waterproof Plywood</li>
                <li className="flex items-center gap-2">✓ German Homag CNC Machine Zero-Gap Edge Banding</li>
                <li className="flex items-center gap-2">✓ 10-Year Replacement Guarantee & Free Service</li>
                <li className="flex items-center gap-2">✓ 45-Day Express Delivery, 3-Day Onsite Assembly</li>
                <li className="flex items-center gap-2">✓ Photorealistic 3D VR Preview before fabrication</li>
              </ul>
            </div>

            {/* Traditional Side */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 opacity-75">
              <div className="flex items-center gap-2 font-bold text-slate-400 text-base">
                <span className="text-red-400 font-black">✕</span>
                <span>Traditional Onsite Carpenter Kitchen</span>
              </div>
              <ul className="space-y-2 text-slate-400 text-xs">
                <li className="flex items-center gap-2">✗ Standard Commercial Plywood prone to termite attack & swelling</li>
                <li className="flex items-center gap-2">✗ Hand-glued laminate edges peeling off after 1-2 years</li>
                <li className="flex items-center gap-2">✗ No warranty or accountability after final payment</li>
                <li className="flex items-center gap-2">✗ 3 to 6 months of noisy, dusty onsite construction delays</li>
                <li className="flex items-center gap-2">✗ Manual guesswork layouts with unexpected price hikes</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
