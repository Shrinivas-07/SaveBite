import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateDynamicPrice, formatINR } from '../../utils/pricingEngine';
import SaveBiteLogo from '../SaveBiteLogo';
import UserAvatar from '../UserAvatar';
import {
  X,
  Leaf,
  ShieldCheck,
  Clock,
  ArrowRight,
  AlertTriangle,
  Package
} from 'lucide-react';

export default function OrderModal() {
  const {
    selectedBagForOrder,
    setSelectedBagForOrder,
    simulatedTime,
    reserveBag,
    currentConsumer
  } = useApp();

  const [paymentMode, setPaymentMode] = useState('UPI (Google Pay)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!selectedBagForOrder) return null;

  const bag = selectedBagForOrder;
  const priceDetails = calculateDynamicPrice(bag, simulatedTime);
  const { currentPrice, discountPercent } = priceDetails;
  const savedAmount = bag.originalPrice - currentPrice;

  const handleConfirmOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      reserveBag(bag, paymentMode);
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) setSelectedBagForOrder(null); }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">

        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <SaveBiteLogo className="w-8 h-8 shrink-0" />
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">Reserve Surplus Item</h3>
              <p className="text-[11px] sm:text-xs text-slate-400">Lock in your dynamic markdown price</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedBagForOrder(null)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 sm:space-y-4">

          {/* Ordering Student Banner */}
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <UserAvatar
                src={currentConsumer.avatar}
                name={currentConsumer.name}
                className="w-6 h-6 rounded-full"
              />
              <span className="text-slate-400 truncate">
                Ordering as: <strong className="text-white">{currentConsumer.name}</strong>
              </span>
            </div>
            <span className="font-mono text-emerald-400 font-bold text-[11px]">{currentConsumer.studentId}</span>
          </div>

          {/* Bag summary banner */}
          <div className="flex gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800/80">
            {!imgError ? (
              <img
                src={bag.image}
                alt={bag.title}
                onError={() => setImgError(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
              />
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-emerald-950 flex items-center justify-center shrink-0">
                <SaveBiteLogo className="w-10 h-10" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase font-bold text-emerald-400">{bag.category}</span>
              <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2">{bag.title}</h4>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate">{bag.merchantName}</p>
              <div className="flex items-center gap-2 mt-1.5 text-xs">
                <span className="font-extrabold text-emerald-400">{formatINR(currentPrice)}</span>
                <span className="text-slate-500 line-through text-[11px]">{formatINR(bag.originalPrice)}</span>
                <span className="text-[10px] font-bold text-amber-400">({discountPercent}% OFF)</span>
              </div>
            </div>
          </div>

          {/* EXPIRY & DATES BANNER */}
          <div className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs">
            <div className="flex items-center gap-2 text-amber-300 font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>EXPIRY: {bag.expiryHighlight || bag.expiryDate}</span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">MFG: {bag.mfgDate}</span>
          </div>

          {/* Peek Items Breakdown */}
          {bag.itemsExpected && bag.itemsExpected.length > 0 && (
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Package className="w-3.5 h-3.5 text-emerald-400" />
                <span>Confirmed Contents in This Package:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {bag.itemsExpected.map((item, idx) => {
                  const isObj = typeof item === 'object';
                  return (
                    <li key={idx} className="flex items-start justify-between gap-2 text-[11px]">
                      <span className="flex items-start gap-1.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                        <span>
                          {isObj ? item.name : item}
                          {isObj && item.qty && <span className="text-slate-500 ml-1">({item.qty})</span>}
                        </span>
                      </span>
                      {isObj && item.exp && <span className="text-amber-400 font-mono text-[10px] shrink-0">Exp: {item.exp}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Pickup Window alert */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <strong className="text-amber-300 font-semibold">Self-Pickup Window: {bag.pickupWindow}</strong>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Head to {bag.merchantName} ({bag.distance}). Show your digital QR pass at the counter.
              </p>
            </div>
          </div>

          {/* ESG Impact badge */}
          <div className="bg-emerald-950/40 border border-emerald-800/50 rounded-xl p-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-emerald-300">
              <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Planet &amp; Climate Impact</span>
            </div>
            <div className="text-right font-mono text-[11px] text-emerald-400 font-bold">
              🌿 {bag.co2OffsetKg || 2.1} kg CO₂e Offset
            </div>
          </div>

          {/* Payment Selection */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">
              Select Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'UPI (Google Pay)', label: 'Google Pay', icon: '⚡' },
                { id: 'UPI (PhonePe)', label: 'PhonePe', icon: '🟣' },
                { id: 'UPI (Paytm)', label: 'Paytm UPI', icon: '🔵' },
                { id: 'Cash on Counter Pickup', label: 'Cash at Counter', icon: '💵' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setPaymentMode(opt.id)}
                  type="button"
                  className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-colors flex items-center gap-2 min-h-[42px] ${
                    paymentMode === opt.id
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-white font-semibold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-sm">{opt.icon}</span>
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Calculation Summary */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Original Food Retail Value</span>
              <span>{formatINR(bag.originalPrice)}</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-medium">
              <span>Dynamic Surplus Markdown ({discountPercent}%)</span>
              <span>- {formatINR(savedAmount)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Campus Platform / Eco Fee</span>
              <span className="text-emerald-400 font-semibold">FREE (Grant Sponsored)</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline font-bold text-white text-sm">
              <span>Total Payable</span>
              <span className="text-lg text-emerald-400 font-extrabold">{formatINR(currentPrice)}</span>
            </div>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 pb-safe">
          <button
            onClick={handleConfirmOrder}
            disabled={isSubmitting}
            className="w-full py-3.5 sm:py-3 px-4 rounded-xl font-extrabold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            {isSubmitting ? (
              <span>Securing Your Bag...</span>
            ) : (
              <>
                <span>Pay {formatINR(currentPrice)} &amp; Get QR Pass</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-2 text-[10px] text-slate-500">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>FSSAI Certified Partner Store • 100% Quality Guarantee</span>
          </div>
        </div>

      </div>
    </div>
  );
}
