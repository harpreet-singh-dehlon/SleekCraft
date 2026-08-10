import React from 'react';
import { Check, Sparkles, Shield, Clock, Phone, ArrowRight } from 'lucide-react';
import { PRICING_PLANS } from '../data/kitchenData';

interface PricingPlansProps {
  onBookConsultation: (packagePlan?: string) => void;
  onOpenEstimator: () => void;
}

export const PricingPlans: React.FC<PricingPlansProps> = ({
  onBookConsultation,
  onOpenEstimator
}) => {
  return (
    <section id="pricing" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Transparent Packages</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Modular Kitchen Pricing Tiers</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Turnkey package pricing calculated per square foot with zero hidden installation fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`p-7 rounded-2xl border transition-all flex flex-col justify-between relative shadow-2xl ${
                plan.popular
                  ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-amber-500 ring-2 ring-amber-500/50 scale-105 z-10'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  ★ Most Popular Family Choice
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-xs text-slate-400 mb-4">{plan.tagline}</p>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-amber-400">${plan.pricePerSqFt}</span>
                    <span className="text-xs text-slate-400 font-mono">/ sq. ft.</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-300 mt-1">Est. Kitchen Total: {plan.estimatedTotal}</p>
                </div>

                <div className="space-y-2 text-xs text-slate-400 mb-6">
                  <p className="flex items-center gap-2 text-slate-300">
                    <Shield className="w-4 h-4 text-amber-400" />
                    <span>{plan.warranty}</span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{plan.deliveryDays}-Day Express Delivery</span>
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-8 border-t border-slate-800 space-y-2">
                <button
                  onClick={() => onBookConsultation(`Selected Package: ${plan.name}`)}
                  className={`w-full py-3 rounded-xl font-bold text-xs shadow-lg transition-all ${
                    plan.popular
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                  }`}
                >
                  Select Package & Book Site Visit
                </button>

                <button
                  onClick={onOpenEstimator}
                  className="w-full text-center text-[11px] text-amber-400 hover:underline py-1"
                >
                  Or Calculate Exact Sq Ft Cost →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
