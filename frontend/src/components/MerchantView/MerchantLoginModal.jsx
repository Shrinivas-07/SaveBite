import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CAMPUSES, DEMO_MERCHANTS } from '../../data/mockData';
import UserAvatar from '../UserAvatar';
import {
  X,
  Store,
  Mail,
  ShieldCheck,
  ArrowRight,
  Check,
  Building2,
  MapPin
} from 'lucide-react';

export default function MerchantLoginModal() {
  const {
    currentMerchant,
    loginMerchant,
    isMerchantLoginModalOpen,
    setIsMerchantLoginModalOpen
  } = useApp();

  const [campusFilter, setCampusFilter] = useState('ALL');

  if (!isMerchantLoginModalOpen) return null;

  const filteredMerchants = campusFilter === 'ALL'
    ? DEMO_MERCHANTS
    : DEMO_MERCHANTS.filter(m => m.campusId === campusFilter);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) setIsMerchantLoginModalOpen(false); }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">

        {/* Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-amber-950/70 via-slate-900 to-slate-900 border-b border-slate-800 flex items-start sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white">Merchant Portal Switcher</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {DEMO_MERCHANTS.length} Demo Stores
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Select any verified FSSAI business across 4 university hubs
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMerchantLoginModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Campus Filter Pills */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-950/70 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
          <button
            onClick={() => setCampusFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
              campusFilter === 'ALL'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            All Hubs ({DEMO_MERCHANTS.length})
          </button>
          {CAMPUSES.map(c => (
            <button
              key={c.id}
              onClick={() => setCampusFilter(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                campusFilter === c.id
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {c.name.split(',')[0].replace('Delhi University ', 'DU ')}
            </button>
          ))}
        </div>

        {/* Merchant Options */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
          {filteredMerchants.map((merch) => {
            const isCurrent = currentMerchant?.id === merch.id;
            return (
              <div
                key={merch.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-amber-500/15 border-amber-500/50 shadow-lg shadow-amber-500/5'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <UserAvatar
                    src={merch.avatar}
                    name={merch.name}
                    className="w-12 h-12 rounded-xl border border-slate-800"
                    fallbackClass="bg-amber-500/20 text-amber-300 border-amber-500/30"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{merch.name}</h4>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-950">
                          Active
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono mt-0.5 break-all">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{merch.email}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        {merch.campusName.split(',')[0]}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-slate-500" />
                        {merch.type}
                      </span>
                      <span>•</span>
                      <span className="text-emerald-400 font-mono">FSSAI #{merch.fssai}</span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
                  <button
                    onClick={() => loginMerchant(merch.id)}
                    className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      isCurrent
                        ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold cursor-default'
                        : 'bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {isCurrent ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Logged In</span>
                      </>
                    ) : (
                      <>
                        <span>Connect Store</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 bg-slate-950 border-t border-slate-800 pb-safe text-[11px] text-slate-500 flex items-center justify-center gap-1.5 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Multi-tenant isolation: Switching stores automatically updates campus &amp; order queue.</span>
        </div>

      </div>
    </div>
  );
}
