import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateDynamicPrice, formatINR } from '../../utils/pricingEngine';
import SaveBiteLogo from '../SaveBiteLogo';
import {
  MapPin,
  Flame,
  ChevronRight,
  Leaf,
  ArrowDownRight,
  AlertTriangle,
  Zap,
  Moon,
  Package
} from 'lucide-react';

export default function BagCard({ bag }) {
  const { simulatedTime, setSelectedBagForOrder } = useApp();
  const [showContents, setShowContents] = useState(false);
  const [imgError, setImgError] = useState(false);

  const priceDetails = calculateDynamicPrice(bag, simulatedTime);
  const { currentPrice, discountPercent, stageLabel, isFloorPrice, nextDrop, progressToNext } = priceDetails;

  const isSoldOut = bag.quantityAvailable <= 0;
  const is24x7 = bag.listingType === '24_7_EXPIRY_GROCERY';

  const isCriticalExpiry = bag.daysUntilExpiry <= 1 || bag.expirySeverity === 'critical';
  const isMediumExpiry = bag.daysUntilExpiry > 1 && bag.daysUntilExpiry <= 4;

  return (
    <div className={`group relative rounded-2xl sm:rounded-3xl bg-slate-900 border transition-all duration-300 flex flex-col overflow-hidden ${
      isSoldOut
        ? 'border-slate-800 opacity-60'
        : 'border-slate-800/90 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10'
    }`}>

      {/* Top Banner Image & Badges */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-950">
        {!imgError ? (
          <img
            src={bag.image}
            alt={bag.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center gap-2">
            <SaveBiteLogo className="w-12 h-12 opacity-90" />
            <span className="text-[11px] font-semibold text-emerald-300/80">{bag.category}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center max-w-[66%]">
          <span className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md flex items-center gap-1 shadow-md ${
            is24x7
              ? 'bg-amber-500 text-slate-950'
              : 'bg-emerald-500 text-slate-950'
          }`}>
            {is24x7 ? <Zap className="w-2.5 h-2.5 fill-current" /> : <Moon className="w-2.5 h-2.5" />}
            {is24x7 ? '24/7 Expiry' : 'Night Deal'}
          </span>

          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-900/85 backdrop-blur-md text-slate-200 border border-slate-700/60 truncate max-w-[130px]">
            {bag.category}
          </span>
        </div>

        {/* Live Dynamic Discount Tag */}
        <div className="absolute top-3 right-3">
          <div className={`px-2.5 py-1 rounded-xl font-black text-xs flex items-center gap-1 shadow-lg backdrop-blur-md ${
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
            <span className="px-2.5 py-0.5 rounded-md bg-red-950/90 text-red-400 border border-red-800">
              Sold Out
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-amber-400 border border-amber-500/30">
              Only {bag.quantityAvailable} {bag.quantityAvailable === 1 ? 'pack' : 'packs'} left
            </span>
          )}
        </div>

        {/* Dietary Tag */}
        <div className="absolute bottom-3 right-3 text-[10px] text-emerald-400 font-bold bg-slate-900/90 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-emerald-500/30 flex items-center gap-1">
          <Leaf className="w-3 h-3" />
          <span>{bag.dietary}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">

        <div>
          {/* PROMINENTLY HIGHLIGHTED EXPIRY DATE & MFG DATE */}
          <div className="mb-3 p-2.5 rounded-2xl bg-slate-950 border border-slate-800/90 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1.5 tracking-wide ${
                isCriticalExpiry
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse'
                  : isMediumExpiry
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span className="line-clamp-1">EXPIRY: {bag.expiryHighlight || bag.expiryDate}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] sm:text-[11px] text-slate-400 font-mono px-1">
              <span>MFG: {bag.mfgDate}</span>
              <span className="text-slate-500">Pickup: {bag.pickupWindow}</span>
            </div>
          </div>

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

          {/* Product Title */}
          <h3 className="text-sm sm:text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors line-clamp-2 sm:line-clamp-1">
            {bag.title}
          </h3>

          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
            {bag.description}
          </p>

          {/* Specific Peek Items Breakdown (Interactive) */}
          <div className="mt-3 pt-2.5 border-t border-slate-800/60">
            <button
              onClick={() => setShowContents(!showContents)}
              className="text-[11px] text-slate-400 hover:text-emerald-400 flex items-center justify-between w-full font-medium transition-colors py-1"
            >
              <span className="flex items-center gap-1 font-bold text-slate-300">
                <Package className="w-3.5 h-3.5 text-amber-400" />
                Peek Items ({bag.itemsExpected?.length || 0})
              </span>
              <span className="text-[10px] text-emerald-400 underline font-semibold">
                {showContents ? 'Hide' : 'View contents'}
              </span>
            </button>

            {showContents && (
              <div className="mt-2 space-y-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 animate-fade-in">
                {(bag.itemsExpected || []).map((item, i) => {
                  const isObj = typeof item === 'object';
                  return (
                    <div key={i} className="flex items-start justify-between gap-2 py-0.5 border-b border-slate-900 last:border-0">
                      <div className="flex items-start gap-1.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                        <div className="min-w-0">
                          <strong className="text-white">{isObj ? item.name : item}</strong>
                          {isObj && item.qty && <span className="text-slate-400 ml-1">({item.qty})</span>}
                        </div>
                      </div>
                      {isObj && item.exp && (
                        <span className="text-[10px] font-mono text-amber-400 shrink-0">
                          Exp: {item.exp}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Pricing Engine Section */}
        <div className="mt-4 pt-3 border-t border-slate-800/80">

          <div className="flex items-baseline justify-between gap-2 mb-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white tracking-tight">
                  {formatINR(currentPrice)}
                </span>
                <span className="text-xs text-slate-500 line-through">
                  {formatINR(bag.originalPrice)}
                </span>
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">
                Save {formatINR(bag.originalPrice - currentPrice)} right now
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {stageLabel}
              </span>
            </div>
          </div>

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
            </div>
          ) : (
            <div className="bg-emerald-950/40 p-1.5 rounded-lg border border-emerald-800/40 mb-3 text-center text-[10px] text-emerald-300 font-medium">
              ⚡ Lowest guaranteed clearance floor price active!
            </div>
          )}

          <button
            onClick={() => setSelectedBagForOrder(bag)}
            disabled={isSoldOut}
            className={`w-full py-3 sm:py-2.5 px-4 min-h-[44px] rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              isSoldOut
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 active:scale-[0.98]'
            }`}
          >
            <span>{isSoldOut ? 'Sold Out' : 'Rescue & Reserve Product'}</span>
            {!isSoldOut && <ChevronRight className="w-4 h-4 stroke-[2.5]" />}
          </button>

        </div>

      </div>

    </div>
  );
}
