import React, { useState } from 'react';
import { X, Star, ShieldCheck, Check, ShoppingBag, Ruler, Palette, Sparkles, Layers, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedFinish: string,
    selectedLayout: string,
    customLengthFeet: number,
    customWidthFeet: number,
    calculatedPrice: number
  ) => void;
  onOpenEstimator: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenEstimator
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]?.name || '');
  const [selectedLayout, setSelectedLayout] = useState(product.layouts[0] || 'Island');
  const [lengthFeet, setLengthFeet] = useState(product.dimensionsDefault.lengthFeet);
  const [widthFeet, setWidthFeet] = useState(product.dimensionsDefault.widthFeet);

  // Dynamic price calculation based on sq ft area adjustments
  const baseAreaSqFt = product.dimensionsDefault.lengthFeet * product.dimensionsDefault.widthFeet;
  const currentAreaSqFt = lengthFeet * widthFeet;
  const areaRatio = currentAreaSqFt / (baseAreaSqFt || 1);
  const calculatedPrice = Math.round(product.basePrice * Math.max(0.7, areaRatio));

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const handleAdd = () => {
    onAddToCart(product, selectedFinish, selectedLayout, lengthFeet, widthFeet, calculatedPrice);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono uppercase font-semibold">
              {product.category}
            </span>
            <span className="text-xs text-slate-400">Model Ref: #{product.id}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-8 flex-1">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Image Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                <img
                  src={images[activeImageIndex]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-amber-400 text-xs px-2.5 py-1 rounded-md font-bold border border-slate-800 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-20 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Specs Badge Box */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">German Hardware:</span>
                  <span className="font-semibold text-white">Blum Soft-Close Tandem</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">Core Board:</span>
                  <span className="font-semibold text-white">100% BWR Marine Ply</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">Warranty:</span>
                  <span className="font-semibold text-amber-400">{product.warrantyYears}-Year Guarantee</span>
                </div>
              </div>

            </div>

            {/* Right Customization Panel */}
            <div className="lg:col-span-6 space-y-6">
              
              <div>
                <h2 className="text-2xl font-bold text-white">{product.name}</h2>
                <p className="text-xs text-amber-400 font-medium mt-1">{product.tagline}</p>
                <p className="text-slate-300 text-xs leading-relaxed mt-3">{product.description}</p>
              </div>

              {/* Finish Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Palette className="w-3.5 h-3.5 text-amber-400" /> Choose Cabinet Finish:</span>
                  <span className="text-amber-400">{selectedFinish}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.finishes.map((f) => (
                    <button
                      key={f.name}
                      onClick={() => setSelectedFinish(f.name)}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2 text-xs transition-all ${
                        selectedFinish === f.name
                          ? 'bg-slate-800 border-amber-400 text-white font-bold shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-slate-700 flex-shrink-0" style={{ backgroundColor: f.hex }} />
                      <span className="truncate">{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-amber-400" /> Select Room Layout Shape:</span>
                  <span className="text-amber-400">{selectedLayout}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.layouts.map((layout) => (
                    <button
                      key={layout}
                      onClick={() => setSelectedLayout(layout)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                        selectedLayout === layout
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {layout}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room Size Adjuster */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200 flex items-center gap-1.5">
                    <Ruler className="w-3.5 h-3.5 text-amber-400" /> Kitchen Dimensions:
                  </span>
                  <span className="text-slate-400 font-mono">{lengthFeet} ft × {widthFeet} ft ({currentAreaSqFt} sq ft)</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Length (Feet)</label>
                    <input
                      type="range"
                      min={6}
                      max={24}
                      value={lengthFeet}
                      onChange={(e) => setLengthFeet(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Width (Feet)</label>
                    <input
                      type="range"
                      min={6}
                      max={20}
                      value={widthFeet}
                      onChange={(e) => setWidthFeet(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Price Display & Add CTA */}
              <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Estimated Customized Price</span>
                  <span className="text-2xl font-black text-amber-400">${calculatedPrice.toLocaleString()}</span>
                </div>

                <button
                  onClick={handleAdd}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-xl flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Quote Cart</span>
                </button>
              </div>

            </div>

          </div>

          {/* Included Features List */}
          <div className="pt-6 border-t border-slate-800">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Key Engineering Highlights Included:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded bg-slate-950/60 border border-slate-800/80">
                  <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
