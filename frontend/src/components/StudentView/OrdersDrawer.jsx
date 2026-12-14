import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/pricingEngine';
import {
  X,
  ReceiptText,
  QrCode,
  Leaf,
  ShieldCheck
} from 'lucide-react';

export default function OrdersDrawer({ isOpen, onClose }) {
  const { orders, consumerOrders, currentConsumer, setActivePickupPass } = useApp();
  const [scope, setScope] = useState('mine'); // 'mine' | 'all'

  if (!isOpen) return null;

  const displayedOrders = scope === 'mine' ? consumerOrders : orders;
  const totalSaved = displayedOrders.reduce((sum, o) => sum + (o.savedAmount || 0), 0);
  const totalCo2Saved = displayedOrders.reduce((sum, o) => sum + (o.co2SavedKg || 2.1), 0).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-slate-900 sm:border-l border-slate-800 shadow-2xl flex flex-col">

          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
                <ReceiptText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white truncate">My Food Passes</h3>
                <p className="text-xs text-slate-400 truncate">Active pickup codes &amp; receipts</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close food passes drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scope Toggle */}
          <div className="px-4 pt-3 pb-2 bg-slate-900 border-b border-slate-800/70 flex gap-2">
            <button
              onClick={() => setScope('mine')}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-colors ${
                scope === 'mine'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {currentConsumer.name.split(' ')[0]}'s Passes ({consumerOrders.length})
            </button>
            <button
              onClick={() => setScope('all')}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-colors ${
                scope === 'all'
                  ? 'bg-slate-100 text-slate-950'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              All Campus Feed ({orders.length})
            </button>
          </div>

          {/* Student Impact Summary Banner */}
          <div className="p-4 bg-gradient-to-br from-emerald-950/60 to-slate-900 border-b border-slate-800">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1">
              <Leaf className="w-3 h-3" />
              {scope === 'mine' ? `${currentConsumer.name.split(' ')[0]}'s Rescue Impact` : 'Live Campus Rescue Totals'}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400">Money Saved</span>
                <div className="text-lg font-mono font-black text-emerald-400">
                  {formatINR(totalSaved)}
                </div>
              </div>
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400">CO₂e Prevented</span>
                <div className="text-lg font-mono font-black text-teal-300">
                  {totalCo2Saved} kg
                </div>
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {displayedOrders.length === 0 ? (
              <div className="h-56 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <ReceiptText className="w-12 h-12 stroke-1 mb-2 text-slate-600" />
                <p className="text-sm font-semibold text-slate-400">No surplus bags reserved yet</p>
                <p className="text-xs text-slate-500 mt-1">Explore tonight's bakery &amp; dark-store bags and save up to 75%!</p>
              </div>
            ) : (
              displayedOrders.map(order => {
                const isReady = order.status === 'READY_FOR_PICKUP';
                return (
                  <div
                    key={order.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isReady
                        ? 'bg-slate-950 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                        : 'bg-slate-950/50 border-slate-800 opacity-85'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-slate-400">#{order.id}</span>
                        <h4 className="text-sm font-bold text-white mt-0.5 line-clamp-2">{order.bagTitle}</h4>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{order.merchantName}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        isReady
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {isReady ? 'READY' : 'COLLECTED'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/80 text-xs">
                      <div>
                        <span className="text-slate-500 text-[10px]">Paid: </span>
                        <span className="font-bold text-white font-mono">{formatINR(order.paidPrice)}</span>
                        <span className="text-emerald-400 text-[10px] ml-1">(-{formatINR(order.savedAmount)})</span>
                      </div>
                      <div className="font-mono text-[11px] text-amber-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        PIN: {order.pin}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActivePickupPass(order);
                        onClose();
                      }}
                      className="w-full mt-3 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{isReady ? 'Open QR Pickup Pass' : 'View Pass Receipt'}</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer note */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/60 pb-safe text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>FSSAI Certified Partner Stores Only</span>
          </div>

        </div>
      </div>
    </div>
  );
}
