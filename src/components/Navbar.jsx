import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CAMPUSES } from '../data/mockData';
import { 
  ShoppingBag, 
  Store, 
  Award, 
  MapPin, 
  Clock, 
  ReceiptText, 
  ChevronDown,
  Sparkles,
  Leaf
} from 'lucide-react';

export default function Navbar({ onOpenOrdersDrawer }) {
  const { 
    currentCampus, 
    currentCampusId, 
    setCurrentCampusId, 
    currentRole, 
    setCurrentRole,
    orders,
    simulatedTime 
  } = useApp();

  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);

  const activeOrdersCount = orders.filter(o => o.status === 'READY_FOR_PICKUP').length;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Leaf className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white">Save<span className="text-emerald-400">Bite</span></span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Campus Surplus
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Dynamic Expiry & Surplus Marketplace</p>
            </div>
          </div>

          {/* Campus Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider leading-none">Campus Area</div>
                <div className="font-semibold text-slate-100 truncate max-w-[150px] sm:max-w-[210px]">
                  {currentCampus.name}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {campusDropdownOpen && (
              <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-fade-in">
                <div className="text-[11px] font-semibold text-slate-400 px-3 py-1.5 uppercase tracking-wider">
                  Select University Testbed
                </div>
                {CAMPUSES.map(campus => (
                  <button
                    key={campus.id}
                    onClick={() => {
                      setCurrentCampusId(campus.id);
                      setCampusDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors flex items-start gap-2.5 ${
                      currentCampusId === campus.id
                        ? 'bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">{campus.name}</div>
                      <div className="text-[11px] text-slate-400">{campus.landmark} • {campus.city}</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5 font-medium">
                        {campus.activeBagsCount} Bags active tonight • Avg {campus.avgDiscount} off
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Role Navigation Pills */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <div className="p-1 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center gap-1">
              <button
                onClick={() => setCurrentRole('student')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentRole === 'student'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Student</span> Marketplace
              </button>

              <button
                onClick={() => setCurrentRole('merchant')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentRole === 'merchant'
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Merchant</span> Portal
              </button>

              <button
                onClick={() => setCurrentRole('grant')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentRole === 'grant'
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Innovation</span> Grant ESG
              </button>
            </div>

            {/* My Orders / Pickup Pass Button */}
            {currentRole === 'student' && (
              <button
                onClick={onOpenOrdersDrawer}
                className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                title="View Active Orders and QR Pickup Passes"
              >
                <ReceiptText className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">My Passes</span>
                {activeOrdersCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-extrabold text-slate-950 animate-pulse">
                    {activeOrdersCount}
                  </span>
                )}
              </button>
            )}
          </nav>

        </div>
      </div>
    </header>
  );
}
