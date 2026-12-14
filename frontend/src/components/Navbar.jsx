import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CAMPUSES } from '../data/mockData';
import SaveBiteLogo from './SaveBiteLogo';
import UserAvatar from './UserAvatar';
import {
  ShoppingBag,
  Store,
  Award,
  MapPin,
  ReceiptText,
  ChevronDown,
  Check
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
    merchantPendingPickups,
    bags
  } = useApp();

  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeOrdersCount = consumerOrders.filter(o => o.status === 'READY_FOR_PICKUP').length;

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCampusDropdownOpen(false);
      }
    }
    if (campusDropdownOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('touchstart', handleOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [campusDropdownOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2">

            {/* Left: Unified Logo + Campus Selector (Visible on ALL screen sizes!) */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                onClick={() => setCurrentRole('student')}
                className="flex items-center gap-2 shrink-0 text-left group"
              >
                <SaveBiteLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform group-hover:scale-105" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                      Save<span className="text-emerald-400">Bite</span>
                    </span>
                    <span className="hidden xl:inline-block text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      24/7 Expiry &amp; Night Hub
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 hidden lg:block leading-none mt-0.5">
                    Campus Dynamic Surplus Marketplace
                  </p>
                </div>
              </button>

              {/* Campus Selector Dropdown — Works cleanly on Mobile & Desktop */}
              <div className="relative shrink-0" ref={dropdownRef}>
                <button
                  onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/70 text-xs font-medium text-slate-200 transition-colors"
                  aria-label="Select campus hub"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div className="text-left min-w-0">
                    <div className="text-[8px] sm:text-[9px] text-slate-400 uppercase tracking-wider leading-none hidden sm:block">
                      Campus Area
                    </div>
                    <div className="font-semibold text-slate-100 truncate max-w-[96px] sm:max-w-[165px] text-[11px] sm:text-xs">
                      {currentCampus.name.split(',')[0].replace('Delhi University ', 'DU ')}
                    </div>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${campusDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {campusDropdownOpen && (
                  <div className="fixed sm:absolute left-3 right-3 sm:left-0 sm:right-auto top-16 sm:top-full mt-1 sm:mt-2 sm:w-80 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in">
                    <div className="text-[10px] font-bold text-slate-400 px-3 py-1.5 uppercase tracking-wider flex items-center justify-between">
                      <span>Select University Hub</span>
                      <span className="text-emerald-400">{CAMPUSES.length} Live Hubs</span>
                    </div>
                    <div className="space-y-1">
                      {CAMPUSES.map(campus => {
                        const liveCount = bags.filter(b => b.campusId === campus.id).length;
                        const isSelected = currentCampusId === campus.id;
                        return (
                          <button
                            key={campus.id}
                            onClick={() => {
                              setCurrentCampusId(campus.id);
                              setCampusDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors flex items-start justify-between gap-2.5 ${
                              isSelected
                                ? 'bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <div className="font-semibold text-white truncate">{campus.name}</div>
                                <div className="text-[11px] text-slate-400 truncate">
                                  {campus.landmark} • {liveCount} offers
                                </div>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Center: Desktop Role Navigation Pills */}
            <nav className="hidden md:flex items-center gap-2">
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
                  <span>Student Marketplace</span>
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
                  <span>Merchant Portal</span>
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
                  <span>Innovation Grant</span>
                </button>
              </div>
            </nav>

            {/* Right: Profile / Orders / Merchant Switcher */}
            <div className="flex items-center gap-1.5 shrink-0">
              {currentRole !== 'merchant' && (
                <>
                  <button
                    onClick={() => setIsConsumerProfileOpen(true)}
                    className="flex items-center gap-2 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 transition-colors shadow-sm"
                    title="View Profile & Order History"
                  >
                    <UserAvatar
                      src={currentConsumer.avatar}
                      name={currentConsumer.name}
                      className="w-6 h-6 rounded-lg border border-emerald-500/40"
                    />
                    <div className="text-left hidden sm:block">
                      <div className="text-xs font-bold leading-none text-white">
                        {currentConsumer.name.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-emerald-400 leading-none mt-0.5 font-mono">
                        ₹{currentConsumer.totalSavedINR} saved
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={onOpenOrdersDrawer}
                    className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                    title="Active Orders & Pickup Passes"
                    aria-label="Open my food passes"
                  >
                    <ReceiptText className="w-4 h-4 text-emerald-400" />
                    {activeOrdersCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-extrabold text-slate-950 animate-pulse">
                        {activeOrdersCount}
                      </span>
                    )}
                  </button>
                </>
              )}

              {currentRole === 'merchant' && (
                <button
                  onClick={() => setIsMerchantLoginModalOpen(true)}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-amber-400 transition-colors"
                  title="Switch between demo business profiles"
                >
                  <Store className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate max-w-[85px] sm:max-w-[130px]">
                    {currentMerchant.name.split(' ')[0]}
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline">Switch</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Native-App Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 px-2 pt-1.5 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          <button
            onClick={() => setCurrentRole('student')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
              currentRole === 'student'
                ? 'text-emerald-400 bg-emerald-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 leading-none">Market</span>
          </button>

          <button
            onClick={onOpenOrdersDrawer}
            className="relative flex flex-col items-center justify-center py-1.5 rounded-xl text-slate-400 hover:text-slate-200 transition-all"
          >
            <div className="relative">
              <ReceiptText className="w-5 h-5 text-emerald-400" />
              {activeOrdersCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-extrabold text-slate-950">
                  {activeOrdersCount}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5 leading-none">Passes</span>
          </button>

          <button
            onClick={() => setCurrentRole('merchant')}
            className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
              currentRole === 'merchant'
                ? 'text-amber-400 bg-amber-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="relative">
              <Store className="w-5 h-5" />
              {merchantPendingPickups.length > 0 && (
                <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              )}
            </div>
            <span className="text-[10px] mt-0.5 leading-none">Merchant</span>
          </button>

          <button
            onClick={() => setCurrentRole('grant')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
              currentRole === 'grant'
                ? 'text-purple-400 bg-purple-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 leading-none">Grant ESG</span>
          </button>
        </div>
      </nav>
    </>
  );
}
