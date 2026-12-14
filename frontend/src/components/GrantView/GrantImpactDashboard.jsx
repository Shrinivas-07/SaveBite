import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/pricingEngine';
import { 
  Award, 
  Leaf, 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  Flame, 
  BarChart3, 
  Layers, 
  Target, 
  CheckCircle2, 
  FileText, 
  Sparkles,
  ArrowRight,
  Globe2,
  Cpu
} from 'lucide-react';

export default function GrantImpactDashboard() {
  const { currentCampus, esgMetrics } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 bg-gradient-to-r from-purple-950/80 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>University Innovation & Seed Grant Evaluation Panel</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            SaveBite: Dynamic Food Rescue & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-emerald-400">
              Campus Circular Economy Marketplace
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Solving the dual crisis of urban commercial food waste and college student food affordability across <strong>{currentCampus.name}</strong> and university hubs in Delhi NCR.
          </p>
        </div>
      </div>

      {/* Live ESG Telemetry Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-white">Live ESG &amp; Climate Impact Telemetry</h2>
          </div>
          <span className="text-[11px] sm:text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 self-start sm:self-auto">
            UNEP / IPCC Verified Benchmark (2.5x Factor)
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

          <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-lg">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400">Food Rescued</span>
              <span className="p-1.5 sm:p-2 rounded-xl bg-emerald-500/15 text-emerald-400 text-xs sm:text-base">🥗</span>
            </div>
            <div className="text-xl sm:text-3xl font-mono font-black text-white mt-2 sm:mt-3">
              {esgMetrics.totalFoodRescuedKg.toLocaleString()} <span className="text-xs sm:text-sm font-sans font-semibold text-emerald-400">kg</span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1.5 sm:mt-2">
              Diverted from municipal landfills in Meerut &amp; Delhi NCR.
            </p>
          </div>

          <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-lg">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400">CO₂e Prevented</span>
              <span className="p-1.5 sm:p-2 rounded-xl bg-teal-500/15 text-teal-400 text-xs sm:text-base">🌿</span>
            </div>
            <div className="text-xl sm:text-3xl font-mono font-black text-white mt-2 sm:mt-3">
              {esgMetrics.totalCo2ePreventedKg.toLocaleString()} <span className="text-xs sm:text-sm font-sans font-semibold text-teal-400">kg</span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1.5 sm:mt-2">
              Equal to ~{esgMetrics.carKmEquivalent.toLocaleString()} km of car travel avoided.
            </p>
          </div>

          <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-lg">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400">Student Saved</span>
              <span className="p-1.5 sm:p-2 rounded-xl bg-amber-500/15 text-amber-400 text-xs sm:text-base">💰</span>
            </div>
            <div className="text-xl sm:text-3xl font-mono font-black text-white mt-2 sm:mt-3 truncate">
              {formatINR(esgMetrics.totalStudentSavingsINR)}
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1.5 sm:mt-2">
              Cash retained via 50%–75% markdown deals.
            </p>
          </div>

          <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-lg">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400">Water Saved</span>
              <span className="p-1.5 sm:p-2 rounded-xl bg-blue-500/15 text-blue-400 text-xs sm:text-base">💧</span>
            </div>
            <div className="text-xl sm:text-3xl font-mono font-black text-white mt-2 sm:mt-3">
              {(esgMetrics.waterSavedLiters / 1000).toFixed(1)} <span className="text-xs sm:text-sm font-sans font-semibold text-blue-400">kL</span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1.5 sm:mt-2">
              Embodied agricultural &amp; dairy water preserved.
            </p>
          </div>

        </div>
      </div>

      {/* The Indian Market Fit & FSSAI Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Why India & Why Now */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
          <div className="flex items-center gap-2 mb-3">
            <Globe2 className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Why "Too Good To Go" Adapted for India Works</h3>
          </div>

          <div className="space-y-3.5 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Eliminating the "Basi Khana" Taboo:</strong>
                <p className="text-slate-400 mt-0.5">
                  Instead of cooked curries/buffets, SaveBite anchors on <strong>artisan bakery items, sealed packaged groceries, dark-store overstock, and cafe gourmet wraps</strong>. There is zero stigma associated with a high-end brownie or Greek yogurt.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Zero Menu Friction (The Surprise Bag):</strong>
                <p className="text-slate-400 mt-0.5">
                  Bakery and cafe workers at 10 PM have zero time to enter 20 SKU items. With SaveBite, they tap <strong>"List 4 Bakery Surprise Bags"</strong> in 10 seconds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">FSSAI & Food Safety Built-in:</strong>
                <p className="text-slate-400 mt-0.5">
                  All partners must hold an active FSSAI registration. Clear consumption timeline tags (e.g. "Consume within 18 hours") are printed on every digital pass.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Pricing Engine Curve */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white">The Dynamic Markdown Pricing Curve</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Mathematical price decay maximizes revenue for merchants while guaranteeing liquidation before shop shutters close:
            </p>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">8:00 PM (Window Opens)</span>
                <span className="text-emerald-400 font-bold">50% Discount (Early-bird students)</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">9:00 PM (Shift Handover)</span>
                <span className="text-amber-400 font-bold">60%–65% Discount (Mid rush)</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">9:45 PM (30m to Closing)</span>
                <span className="text-rose-400 font-bold">70%–75% Floor Price (Total clearance)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-[11px] text-purple-300">
            <strong>Game-Theory Incentive:</strong> Students who wait risk the bag being bought by someone else; merchants guarantee non-zero salvage value.
          </div>
        </div>

      </div>

      {/* Grant Budget Allocation Plan */}
      <div className="bg-slate-900 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400 shrink-0" />
            <h3 className="text-sm sm:text-base font-bold text-white">University Grant Budget Utilization Roadmap (₹25,00,000 Seed Grant)</h3>
          </div>
          <span className="text-xs font-mono text-purple-400 font-bold shrink-0">Phase 1: Campus Launch</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs font-bold text-purple-400 uppercase tracking-wider">35% • ₹8.75 Lakhs</div>
            <h4 className="text-sm font-bold text-white mt-1">IoT Smart Campus Lockers</h4>
            <p className="text-xs text-slate-400 mt-1">
              Installation of temperature-controlled OTP lockers at Shobhit campus gate & DU hostels for late 24/7 student pickups.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">30% • ₹7.50 Lakhs</div>
            <h4 className="text-sm font-bold text-white mt-1">Merchant Integration & FSSAI</h4>
            <p className="text-xs text-slate-400 mt-1">
              Onboarding 100+ bakeries, dark stores, and university food stalls across Meerut, Modipuram & Delhi NCR with tamper-proof packaging.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">20% • ₹5.00 Lakhs</div>
            <h4 className="text-sm font-bold text-white mt-1">Tech Stack & Dynamic Algorithm</h4>
            <p className="text-xs text-slate-400 mt-1">
              Refining the automated ML pricing curve, real-time WebSockets synchronization, and iOS/Android native app deployment.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs font-bold text-teal-400 uppercase tracking-wider">15% • ₹3.75 Lakhs</div>
            <h4 className="text-sm font-bold text-white mt-1">Campus Pilot & Marketing</h4>
            <p className="text-xs text-slate-400 mt-1">
              Student ambassador program, awareness drives against food wastage, and initial user acquisition subsidies.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

