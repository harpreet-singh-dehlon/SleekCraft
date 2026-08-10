import React from 'react';
import { Target, Eye, Gem, CheckCircle2 } from 'lucide-react';

export const MissionVision: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 text-white relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Our Guiding Pillars</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Mission & Architectural Vision</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Empowering modern families with sustainable, ergonomically perfected modular living environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Mission Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              To democratize high-end European modular design by engineering durable, water-resistant, and space-maximized kitchen hardware tailored for everyday cooking realities.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Transparent itemized pricing with zero hidden costs</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> 45-day guaranteed factory-to-installation timeline</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Ergonomic golden triangle layout optimization</li>
            </ul>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              To be the benchmark for eco-friendly, zero-formaldehyde home cabinetry globally—setting new milestones in smart kitchen automation and modular living integration.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> 100% Sustainably sourced FSC-certified timber</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> AI-powered 3D VR home simulation tools</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Global chain of 100+ experience centers by 2030</li>
            </ul>
          </div>

          {/* Values Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl group md:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Gem className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Core Values</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Craftsmanship, durability, aesthetic restraint, and absolute customer empathy guide every joint we assemble and every finish we apply.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> German precision Blum soft-close standards</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> 10-Year unyielding warranty backing</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Uncompromised hygienic surface technology</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
