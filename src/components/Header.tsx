import React, { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Menu, X, Sparkles, ChevronRight, Calculator, MapPin } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenEstimator: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  onOpenCart,
  onOpenEstimator,
  onScrollToSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', id: 'products' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Why Choose Us', id: 'why-us' },
    { name: 'Pricing Plans', id: 'pricing' },
    { name: 'Showrooms', id: 'showrooms' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3 border-b border-slate-800/80 text-white' 
        : 'bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-transparent py-5 text-white'
    }`}>
      {/* Top Banner */}
      <div className="hidden lg:block bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 text-xs font-semibold py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Special Offer: Book a Free 3D VR Kitchen Consultation & get 15% off Modular Hardware
          </span>
          <div className="flex items-center gap-4 text-slate-900 font-medium">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> 45+ Showrooms</span>
            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> Toll Free: 1-800-SLEEK-KITCHEN</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              S
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
                SleekCraft
                <span className="text-amber-400 font-serif italic text-sm">Kitchens</span>
              </span>
              <p className="text-[10px] text-slate-400 tracking-wider uppercase -mt-1 font-mono">Modular Luxury & Living</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-slate-300 hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenEstimator}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-all shadow-sm"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>Cost Estimator</span>
            </button>

            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg hover:shadow-amber-500/20 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart & Quote</span>
              {totalCartCount > 0 && (
                <span className="ml-1 bg-slate-950 text-amber-400 text-[11px] px-1.5 py-0.5 rounded-full font-mono">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-lg bg-amber-500 text-slate-950 font-bold"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-slate-950 text-amber-400 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenEstimator(); }}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-slate-800 text-amber-400 border border-amber-500/30 text-xs font-semibold"
            >
              <Calculator className="w-4 h-4" />
              Kitchen Price Estimator
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCart(); }}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold"
            >
              <ShoppingBag className="w-4 h-4" />
              Quote Cart ({totalCartCount})
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-slate-800 rounded-lg font-medium"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-amber-400" /> 1-800-SLEEK-KITCHEN</span>
            <span className="text-amber-400 font-semibold">10-Year Warranty</span>
          </div>
        </div>
      )}
    </header>
  );
};
