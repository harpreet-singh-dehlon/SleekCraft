import React from 'react';
import { Shield, MapPin, Phone, Mail, Award, ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
  onOpenEstimator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenEstimator }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-md">
                S
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
                  SleekCraft
                  <span className="text-amber-400 font-serif italic text-sm">Kitchens</span>
                </span>
                <p className="text-[10px] text-slate-400 tracking-wider uppercase -mt-1 font-mono">Modular Luxury & Living</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              International leader in luxury modular kitchen architecture, German soft-close fittings, 100% waterproof BWR marine grade plywood, and custom home storage solutions.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-amber-400 font-semibold">
              <Shield className="w-4 h-4" />
              <span>10-Year Unconditional Structural Warranty</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onScrollToSection('hero')} className="hover:text-amber-400 transition-colors">Home & Featured</button></li>
              <li><button onClick={() => onScrollToSection('products')} className="hover:text-amber-400 transition-colors">Product Catalog</button></li>
              <li><button onClick={() => onScrollToSection('about')} className="hover:text-amber-400 transition-colors">About Company</button></li>
              <li><button onClick={() => onScrollToSection('services')} className="hover:text-amber-400 transition-colors">Modular Services</button></li>
              <li><button onClick={() => onScrollToSection('why-us')} className="hover:text-amber-400 transition-colors">Why Choose Us</button></li>
              <li><button onClick={() => onScrollToSection('pricing')} className="hover:text-amber-400 transition-colors">Pricing Packages</button></li>
            </ul>
          </div>

          {/* Experience Centers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Experience Centers</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" /> <span>Fifth Avenue Flagship, NYC</span></li>
              <li className="flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" /> <span>Galleria Way Hub, San Francisco</span></li>
              <li className="flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" /> <span>Mayfair Square, London UK</span></li>
              <li className="pt-2">
                <button
                  onClick={onOpenEstimator}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 text-[11px] font-bold"
                >
                  Calculate Price Online
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Hotline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Customer Hotline</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-amber-400" /> 1-800-SLEEK-KITCHEN</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-amber-400" /> info@sleekcraft.com</p>
              <p className="text-[11px] text-slate-500 pt-2">Zero-Emission German Homag CNC Robotic Manufacturing Facility</p>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 SleekCraft Kitchens & Living Inc. All rights reserved.</p>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Warranty Policy</a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
