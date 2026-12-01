import React from 'react';
import { useApp } from '../../context/AppContext';
import { DEMO_MERCHANTS } from '../../data/mockData';
import { formatINR } from '../../utils/pricingEngine';
import { 
  X, 
  Store, 
  Mail, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Check, 
  Sparkles,
  Lock,
  Building2
} from 'lucide-react';

export default function MerchantLoginModal() {
  const { 
    currentMerchant, 
    loginMerchant, 
    isMerchantLoginModalOpen, 
    setIsMerchantLoginModalOpen 
  } = useApp();

  if (!isMerchantLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-950/70 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Merchant Partner Portal Login</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Trial Demo
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Select from 5 verified pre-loaded businesses to manage listings & orders
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMerchantLoginModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 5 Demo Merchant Options */}
        <div className="p-6 overflow-y-auto space-y-3">
          <div className="text-xs text-slate-400 mb-2">
            Click <strong>"Connect as Merchant"</strong> to log into that business's active order queue & inventory:
          </div>

          {DEMO_MERCHANTS.map((merch) => {
            const isCurrent = currentMerchant?.id === merch.id;
            return (
              <div
                key={merch.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-amber-500/15 border-amber-500/50 shadow-lg shadow-amber-500/5'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={merch.avatar}
                    alt={merch.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-800"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{merch.name}</h4>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-950">
                          Active Session
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono mt-0.5">
                      <Mail className="w-3.5 h-3.5" />
                      <span>{merch.email}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-slate-500" />
                        {merch.type}
                      </span>
                      <span>•</span>
                      <span className="text-emerald-400 font-mono">FSSAI #{merch.fssai}</span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                  <button
                    onClick={() => loginMerchant(merch.id)}
                    className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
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
                        <span>Connect as Merchant</span>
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
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Multi-tenant merchant isolation: Orders route specifically to the chosen merchant.</span>
        </div>

      </div>
    </div>
  );
}

