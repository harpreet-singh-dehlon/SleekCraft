import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, CheckCircle2, ArrowRight, Phone, Calendar } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  onBookConsultation: (details?: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onBookConsultation
}) => {
  if (!isOpen) return null;

  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.calculatedPrice * item.quantity, 0);

  const handleCheckoutQuote = () => {
    const summary = cartItems.map(i => `${i.product.name} (${i.selectedFinish}, ${i.selectedLayout}, ${i.customLengthFeet}x${i.customWidthFeet}ft) x${i.quantity}`).join(' | ');
    onBookConsultation(`Quote Cart Request: ${summary} | Est Total: $${subtotal.toLocaleString()}`);
    setOrderSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between shadow-2xl relative">
        
        {/* Header */}
        <div className="p-4 px-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Your Quote Cart ({cartItems.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {orderSubmitted ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white">Quote Order Registered!</h4>
              <p className="text-xs text-slate-300">
                A SleekCraft senior architect will review your selected kitchen models and send an official itemized PDF estimate.
              </p>
              <button
                onClick={() => { setOrderSubmitted(false); onClose(); }}
                className="mt-4 px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
              >
                Back to Site
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-700 mx-auto" />
              <p className="text-slate-400 text-xs">Your quote cart is empty.</p>
              <p className="text-[11px] text-slate-500">Explore our modular kitchen catalog and customize finishes to add items.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 relative group"
              >
                <div className="flex gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover border border-slate-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                    <p className="text-[11px] text-amber-400 mt-0.5">Finish: {item.selectedFinish}</p>
                    <p className="text-[10px] text-slate-400">
                      Layout: {item.selectedLayout} • {item.customLengthFeet}ft × {item.customWidthFeet}ft
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="font-mono font-bold text-white px-1">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-amber-400">${(item.calculatedPrice * item.quantity).toLocaleString()}</span>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {!orderSubmitted && cartItems.length > 0 && (
          <div className="p-6 bg-slate-950 border-t border-slate-800 space-y-4">
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Materials & Hardware:</span>
                <span className="font-mono font-bold text-white">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">10-Year Warranty & Installation:</span>
                <span className="text-amber-400 font-semibold">Included</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-bold">
                <span className="text-white">Estimated Quote Total:</span>
                <span className="text-amber-400 font-mono">${subtotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutQuote}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Submit Cart & Schedule Onsite Measurement</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
