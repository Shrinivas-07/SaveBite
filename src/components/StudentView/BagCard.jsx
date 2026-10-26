import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateDynamicPrice, formatINR } from '../../utils/pricingEngine';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Flame, 
  ShieldCheck, 
  ChevronRight, 
  Info, 
  Tag, 
  Leaf,
  ArrowDownRight
} from 'lucide-react';

export default function BagCard({ bag }) {
  const { simulatedTime, setSelectedBagForOrder } = useApp();
  const [showContents, setShowContents] = useState(false);

  const priceDetails = calculateDynamicPrice(bag, simulatedTime);
  const { currentPrice, discountPercent, stageLabel, isFloorPrice, nextDrop, progressToNext } = priceDetails;

  const isSoldOut = bag.quantityAvailable <= 0;

  return (
    <div className={`group relative rounded-2xl bg-slate-900 border transition-all duration-300 flex flex-col overflow-hidden ${
      isSoldOut 
        ? 'border-slate-800 opacity-60' 
        : 'border-slate-800/90 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5'
    }`}>
      
      {/* Top Banner Image & Badges */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        <img
          src={bag.image}
          alt={bag.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        {/* Dietary & Category Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-slate-900/90 backdrop-blur-md text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <Leaf className="w-2.5 h-2.5" />
            {bag.dietary}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-900/80 backdrop-blur-md text-slate-300 border border-slate-700/60">
            {bag.category}
          </span>
        </div>

        {/* Live Dynamic Discount Tag */}
        <div className="absolute top-3 right-3">
          <div className={`px-2.5 py-1 rounded-xl font-extrabold text-xs flex items-center gap-1 shadow-lg backdrop-blur-md ${
            discountPercent >= 70
              ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white animate-pulse'
              : discountPercent >= 60
              ? 'bg-amber-500 text-slate-950 font-bold'
              : 'bg-emerald-500 text-slate-950 font-bold'
          }`}>
            <Flame className="w-3.5 h-3.5 fill-current" />
            <span>{discountPercent}% OFF</span>
          </div>
        </div>

        {/* Quantity Remaining Pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-bold">
          {isSoldOut ? (
            <span className="px-2 py-0.5 rounded-md bg-red-950/90 text-red-400 border border-red-800">
              Sold Out Tonight
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-amber-400 border border-amber-500/30">
              Only {bag.quantityAvailable} {bag.quantityAvailable === 1 ? 'bag' : 'bags'} left
            </span>
          )}
        </div>

        {/* Pickup Window badge */}
        <div className="absolute bottom-3 right-3 text-[10px] text-slate-300 bg-slate-900/90 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-800 flex items-center gap-1">
          <Clock className="w-3 h-3 text-emerald-400" />
          <span>{bag.pickupWindow}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Merchant Info & Distance */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-xs font-semibold text-slate-400 truncate">
              {bag.merchantName}
            </h4>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium shrink-0">
              <MapPin className="w-3 h-3" />
              <span>{bag.distance}</span>
            </div>
          </div>

          {/* Bag Title */}
          <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors line-clamp-1">
            {bag.title}
          </h3>

          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
            {bag.description}
          </p>

          {/* Expandable Expected Contents Preview */}
          <div className="mt-3 pt-2.5 border-t border-slate-800/60">
            <button
              onClick={() => setShowContents(!showContents)}
              className="text-[11px] text-slate-400 hover:text-emerald-400 flex items-center justify-between w-full font-medium transition-colors"
            >
              <span>Typical contents in this bag</span>
              <span className="text-[10px] text-emerald-400 underline">
                {showContents ? 'Hide' : 'Peek items'}
              </span>
            </button>

            {showContents && (
              <ul className="mt-2 space-y-1 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-300 animate-fade-in">
                {bag.itemsExpected.map((item, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Dynamic Pricing Engine Section */}
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          
          {/* Price Numbers */}
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-white tracking-tight">
                  {formatINR(currentPrice)}
                </span>
                <span className="text-xs text-slate-500 line-through">
                  {formatINR(bag.originalPrice)}
                </span>
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">
                Save {formatINR(bag.originalPrice - currentPrice)} tonight
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {stageLabel}
              </span>
            </div>
          </div>

          {/* Dynamic Decay Curve Progress Indicator */}
          {nextDrop && !isFloorPrice ? (
            <div className="bg-slate-950 p-2 rounded-xl border border-slate-800/90 mb-3">
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="text-slate-400 flex items-center gap-1">
                  <ArrowDownRight className="w-3 h-3 text-amber-400" />
                  Next drop to <strong className="text-white font-mono">{formatINR(nextDrop.targetPrice)}</strong>
                </span>
                <span className="text-amber-400 font-mono font-semibold">
                  in {nextDrop.minutesRemaining}m
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-red-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressToNext}%` }}
                />
              </div>
              <div className="text-[9px] text-slate-500 mt-1 text-center">
                Risk: Wait for drop or reserve before sold out!
              </div>
            </div>
          ) : (
            <div className="bg-emerald-950/40 p-1.5 rounded-lg border border-emerald-800/40 mb-3 text-center text-[10px] text-emerald-300 font-medium">
              ⚡ Lowest guaranteed floor price active! Maximum savings.
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={() => setSelectedBagForOrder(bag)}
            disabled={isSoldOut}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              isSoldOut
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 active:scale-[0.98]'
            }`}
          >
            <span>{isSoldOut ? 'Sold Out Tonight' : 'Reserve & Rescue Bag'}</span>
            {!isSoldOut && <ChevronRight className="w-4 h-4 stroke-[2.5]" />}
          </button>

        </div>

      </div>

    </div>
  );
}
