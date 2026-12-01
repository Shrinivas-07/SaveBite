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
  Leaf,
  User,
  Users,
  Building2
} from 'lucide-react';

export default function Navbar({ onOpenOrdersDrawer }) {
  const { 
    currentCampus, 
    currentCampusId, 
    setCurrentCampusId, 
    currentRole, 
    setCurrentRole,
    currentConsumer,
    setIsConsumerProfileOpen,
    currentMerchant,
    setIsMerchantLoginModalOpen,
    consumerOrders,
    merchantPendingPickups
  } = useApp();

  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);

  const activeOrdersCount = consumerOrders.filter(o => o.status === 'READY_FOR_PICKUP').length;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Leaf className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold tracking-tight text-white">Save<span className="text-emerald-400">Bite</span></span>
                <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  24/7 Expiry & Night Hub
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">Campus Dynamic Surplus Marketplace</p>
            </div>
          </div>

          {/* Campus Selector Dropdown */}
          <div className="relative shrink-0 hidden md:block">
            <button
              onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-xs font-medium text-slate-200 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <div className="text-left">
                <div className="text-[9px] text-slate-400 uppercase tracking-wider leading-none">Campus Area</div>
                <div className="font-semibold text-slate-100 truncate max-w-[160px]">
                  {currentCampus.name.split(',')[0]}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {campusDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-fade-in">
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
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-start gap-2.5 ${
                      currentCampusId === campus.id
                        ? 'bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">{campus.name}</div>
                      <div className="text-[11px] text-slate-400">{campus.landmark} • {campus.city}</div>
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
                <span className="hidden sm:inline">Student</span> Marketplace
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
                <span className="hidden sm:inline">Merchant</span> Portal
                {merchantPendingPickups.length > 0 && currentRole !== 'merchant' && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                )}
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
                <span className="hidden lg:inline">Innovation</span> Grant
              </button>
            </div>

            {/* Consumer Profile Button (When on Student role) */}
            {currentRole === 'student' && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsConsumerProfileOpen(true)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 transition-colors shadow-sm"
                  title="View Profile & Order History"
                >
                  <img
                    src={currentConsumer.avatar}
                    alt={currentConsumer.name}
                    className="w-6 h-6 rounded-lg object-cover border border-emerald-500/40"
                  />
                  <div className="text-left hidden md:block">
                    <div className="text-xs font-bold leading-none text-white">{currentConsumer.name.split(' ')[0]}</div>
                    <div className="text-[10px] text-emerald-400 leading-none mt-0.5 font-mono">₹{currentConsumer.totalSavedINR} saved</div>
                  </div>
                </button>

                {/* My Orders / Pickup Pass Button */}
                <button
                  onClick={onOpenOrdersDrawer}
                  className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                  title="Active Orders & Pickup Passes"
                >
                  <ReceiptText className="w-4 h-4 text-emerald-400" />
                  {activeOrdersCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-extrabold text-slate-950 animate-pulse">
                      {activeOrdersCount}
                    </span>
                  )}
                </button>
              </div>
            )}

            {/* Merchant Account Switcher Pill (When on Merchant role) */}
            {currentRole === 'merchant' && (
              <button
                onClick={() => setIsMerchantLoginModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-amber-400 transition-colors"
                title="Switch between 5 demo business profiles"
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden sm:inline truncate max-w-[130px]">{currentMerchant.name.split(' ')[0]}</span>
                <span className="text-[10px] text-slate-400">Switch</span>
              </button>
            )}
          </nav>

        </div>
      </div>
    </header>
  );
}
