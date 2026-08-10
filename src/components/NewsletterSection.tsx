import React, { useState } from 'react';
import { Mail, Download, Sparkles, CheckCircle2 } from 'lucide-react';

interface NewsletterSectionProps {
  onSuccessToast: (msg: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onSuccessToast }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    onSuccessToast('Subscription successful! Check your email for the 2026 Modular Kitchen Trends E-Book PDF.');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-2 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/20 text-slate-950 text-xs font-bold uppercase tracking-wider">
              <Download className="w-3.5 h-3.5" /> Free Design Resource
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Download the 2026 Modular Kitchen Design & Material Guide
            </h2>
            <p className="text-slate-900 text-xs sm:text-sm max-w-xl font-medium leading-relaxed">
              Subscribe to receive our 48-page architectural guidebook containing color swatches, German hinge specs, and cost optimization tips. Plus receive a $250 voucher towards your order.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="p-5 rounded-2xl bg-slate-950 text-white border border-slate-800 text-center space-y-2 animate-fadeIn">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-white">Guide Sent to {email}!</h4>
                <p className="text-xs text-slate-300">
                  Your $250 promotional voucher code is: <strong className="text-amber-400 font-mono">SLEEK2026VIP</strong>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-md"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold text-xs shadow-xl flex items-center justify-center gap-2 whitespace-nowrap transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Get Free PDF</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
