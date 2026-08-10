import React, { useState } from 'react';
import { X, Calculator, Sparkles, Shield, Check, Phone, ArrowRight } from 'lucide-react';

interface CostEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: (details?: string) => void;
}

export const CostEstimatorModal: React.FC<CostEstimatorModalProps> = ({
  isOpen,
  onClose,
  onBookConsultation
}) => {
  if (!isOpen) return null;

  const [layoutShape, setLayoutShape] = useState<'L-Shape' | 'U-Shape' | 'Island' | 'Parallel' | 'Straight'>('L-Shape');
  const [lengthFt, setLengthFt] = useState(12);
  const [widthFt, setWidthFt] = useState(10);
  const [finishGrade, setFinishGrade] = useState<'Acrylic' | 'PU Lacquer' | 'High-Gloss Laminate' | 'Solid Wood Shaker'>('Acrylic');
  const [countertopType, setCountertopType] = useState<'Quartz' | 'Granite' | 'Corian Solid Surface' | 'Sintered Stone'>('Quartz');
  const [includePantry, setIncludePantry] = useState(true);
  const [includeAppliances, setIncludeAppliances] = useState(false);

  // Math logic for cost calculation
  const areaSqFt = lengthFt * widthFt;

  const layoutMultipliers = {
    'Straight': 1.0,
    'L-Shape': 1.25,
    'Parallel': 1.35,
    'U-Shape': 1.5,
    'Island': 1.75
  };

  const finishRates = {
    'High-Gloss Laminate': 38,
    'Acrylic': 52,
    'PU Lacquer': 65,
    'Solid Wood Shaker': 85
  };

  const countertopRates = {
    'Granite': 18,
    'Corian Solid Surface': 28,
    'Quartz': 38,
    'Sintered Stone': 58
  };

  const baseCabinetCost = areaSqFt * finishRates[finishGrade] * layoutMultipliers[layoutShape];
  const countertopCost = areaSqFt * countertopRates[countertopType];
  const pantryAddon = includePantry ? 1200 : 0;
  const applianceAddon = includeAppliances ? 1450 : 0;

  const totalEstimatedCost = Math.round(baseCabinetCost + countertopCost + pantryAddon + applianceAddon);

  const handleBookWithEstimate = () => {
    const summary = `${layoutShape} Kitchen (${lengthFt}x${widthFt} ft), ${finishGrade} Finish, ${countertopType} Countertop. Est Price: ~$${totalEstimatedCost.toLocaleString()}`;
    onBookConsultation(summary);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Instant Modular Kitchen Price Estimator</h3>
              <p className="text-[11px] text-slate-400">Calculate itemized budget in real-time based on your room dimensions</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Step 1: Layout Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 block">1. Select Kitchen Layout Shape</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(['Straight', 'L-Shape', 'Parallel', 'U-Shape', 'Island'] as const).map((shape) => (
                <button
                  key={shape}
                  onClick={() => setLayoutShape(shape)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                    layoutShape === shape
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Dimensions */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-200">2. Room Dimensions (Feet)</label>
              <span className="text-amber-400 font-mono font-bold">{lengthFt} ft × {widthFt} ft = {areaSqFt} sq. ft.</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Length: {lengthFt} ft</label>
                <input
                  type="range"
                  min={8}
                  max={30}
                  value={lengthFt}
                  onChange={(e) => setLengthFt(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Width: {widthFt} ft</label>
                <input
                  type="range"
                  min={6}
                  max={25}
                  value={widthFt}
                  onChange={(e) => setWidthFt(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Finish Grade */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 block">3. Cabinet Door Finish Material</label>
            <div className="grid grid-cols-2 gap-2">
              {(['High-Gloss Laminate', 'Acrylic', 'PU Lacquer', 'Solid Wood Shaker'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFinishGrade(f)}
                  className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                    finishGrade === f
                      ? 'bg-slate-800 border-amber-400 text-white font-bold shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span>{f}</span>
                  <span className="text-[10px] text-amber-400 font-mono">${finishRates[f]}/sq ft</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Countertop */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 block">4. Countertop Surface Slab</label>
            <div className="grid grid-cols-2 gap-2">
              {(['Granite', 'Corian Solid Surface', 'Quartz', 'Sintered Stone'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCountertopType(c)}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                    countertopType === c
                      ? 'bg-slate-800 border-amber-400 text-white font-bold shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span>{c}</span>
                  <span className="text-[10px] text-amber-400 font-mono">+${countertopRates[c]}/sq ft</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 5: Add-ons checkboxes */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-200 block">5. Smart Storage & Appliance Add-ons</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                includePantry ? 'bg-amber-500/10 border-amber-500/50 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={includePantry}
                    onChange={(e) => setIncludePantry(e.target.checked)}
                    className="accent-amber-500 rounded"
                  />
                  <span>12-Tray Hydraulic Tall Pantry</span>
                </div>
                <span className="text-amber-400 font-mono">+$1,200</span>
              </label>

              <label className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                includeAppliances ? 'bg-amber-500/10 border-amber-500/50 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={includeAppliances}
                    onChange={(e) => setIncludeAppliances(e.target.checked)}
                    className="accent-amber-500 rounded"
                  />
                  <span>Smart Chimney & Hob Package</span>
                </div>
                <span className="text-amber-400 font-mono">+$1,450</span>
              </label>
            </div>
          </div>

          {/* Estimate Result Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-slate-950 border border-amber-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] text-amber-300 font-mono uppercase font-bold tracking-wider">Calculated Instant Estimate</span>
                <p className="text-2xl sm:text-3xl font-black text-amber-400">${totalEstimatedCost.toLocaleString()}</p>
              </div>

              <div className="text-right text-[10px] text-slate-400">
                <p>Includes German Blum Hinges</p>
                <p>100% BWR Marine Plywood</p>
                <p>10-Year Warranty & Installation</p>
              </div>
            </div>

            <button
              onClick={handleBookWithEstimate}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Book Free Onsite Site Visit With This Estimate</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
