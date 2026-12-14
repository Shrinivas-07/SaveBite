import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DEMO_CONSUMERS } from '../../data/mockData';
import { formatINR } from '../../utils/pricingEngine';
import UserAvatar from '../UserAvatar';
import {
  X,
  User,
  MapPin,
  ReceiptText,
  QrCode,
  Clock,
  ShieldCheck,
  Users
} from 'lucide-react';

export default function ConsumerProfileModal() {
  const {
    currentConsumer,
    loginConsumer,
    isConsumerProfileOpen,
    setIsConsumerProfileOpen,
    consumerOrders,
    setActivePickupPass
  } = useApp();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'profile' | 'switch'

  if (!isConsumerProfileOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">

        {/* Top Profile Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 shrink-0">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 w-full sm:w-auto">
            <div className="relative shrink-0">
              <UserAvatar
                src={currentConsumer.avatar}
                name={currentConsumer.name}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-emerald-500/40 shadow-lg"
              />
              <span
                className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center text-[10px] text-slate-950 font-bold"
                title="Verified Campus Student"
              >
                ✓
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-base sm:text-lg font-black text-white truncate">{currentConsumer.name}</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {currentConsumer.dietaryPreference}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{currentConsumer.program}</p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 mt-1">
                <span className="font-mono text-emerald-400 font-semibold">{currentConsumer.studentId}</span>
                <span>•</span>
                <span className="truncate">{currentConsumer.campusName.split(',')[0]}</span>
              </div>
            </div>

            <button
              onClick={() => setIsConsumerProfileOpen(false)}
              className="sm:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 self-start"
              aria-label="Close profile modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <button
              onClick={() => setActiveTab('switch')}
              className="w-full sm:w-auto px-3 py-2 sm:py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>Switch Demo User ({DEMO_CONSUMERS.length})</span>
            </button>
            <button
              onClick={() => setIsConsumerProfileOpen(false)}
              className="hidden sm:block p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close profile modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats Strip */}
        <div className="grid grid-cols-3 gap-1 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 bg-slate-950 border-b border-slate-800/80 text-center shrink-0">
          <div className="p-1.5 sm:p-2">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500">Total ₹ Saved</span>
            <div className="text-sm sm:text-base font-mono font-black text-emerald-400 mt-0.5">
              {formatINR(currentConsumer.totalSavedINR)}
            </div>
          </div>
          <div className="p-1.5 sm:p-2 border-x border-slate-800/80">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500">CO₂e Avoided</span>
            <div className="text-sm sm:text-base font-mono font-black text-teal-300 mt-0.5">
              {currentConsumer.co2PreventedKg} kg
            </div>
          </div>
          <div className="p-1.5 sm:p-2">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500">Rescued</span>
            <div className="text-sm sm:text-base font-mono font-black text-amber-400 mt-0.5">
              {currentConsumer.rescuedMealsCount} Meals
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Scrollable on Mobile!) */}
        <div className="flex border-b border-slate-800 px-3 sm:px-6 bg-slate-900/60 overflow-x-auto scrollbar-none shrink-0">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3 px-3 sm:px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0 ${
              activeTab === 'orders'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ReceiptText className="w-4 h-4" />
            <span>Orders ({consumerOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-3 sm:px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0 ${
              activeTab === 'profile'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Campus Address</span>
          </button>

          <button
            onClick={() => setActiveTab('switch')}
            className={`py-3 px-3 sm:px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0 ${
              activeTab === 'switch'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Switch Account ({DEMO_CONSUMERS.length})</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">

          {/* TAB 1: ORDER HISTORY */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              {consumerOrders.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  <ReceiptText className="w-12 h-12 stroke-1 mx-auto mb-2 text-slate-600" />
                  <p className="text-sm font-semibold text-slate-400">No orders placed yet</p>
                  <p className="text-xs text-slate-500 mt-1">Browse tonight's bakery bags or 24/7 near-expiry groceries!</p>
                </div>
              ) : (
                consumerOrders.map(order => {
                  const isReady = order.status === 'READY_FOR_PICKUP';
                  return (
                    <div
                      key={order.id}
                      className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${
                        isReady
                          ? 'bg-slate-950 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                          : 'bg-slate-950/60 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-xs font-bold text-white">{order.id}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isReady
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse'
                                : 'bg-slate-800 text-slate-400'
                            }`}>
                              {isReady ? 'READY' : 'COLLECTED'}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                              {order.listingType === '24_7_EXPIRY_GROCERY' ? '⚡ 24/7 Expiry' : '🌙 Night Deal'}
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-white mt-1.5">{order.bagTitle}</h4>
                          <p className="text-xs text-slate-400 mt-0.5 font-medium">{order.merchantName}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-sm font-mono font-extrabold text-emerald-400">
                            {formatINR(order.paidPrice)}
                          </div>
                          <div className="text-[10px] text-slate-400 line-through">
                            {formatINR(order.originalPrice)}
                          </div>
                          <div className="text-[10px] text-emerald-400 font-bold">
                            -{formatINR(order.savedAmount)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-800/80 bg-slate-900/40 p-2.5 rounded-xl">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          📦 Included Items &amp; Expiry:
                        </div>
                        <ul className="space-y-1 text-xs text-slate-300">
                          {(order.itemsList || []).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2 text-xs">
                        <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-2">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-amber-400" />
                            {order.pickupWindow}
                          </span>
                          <span className="font-mono text-amber-400 font-bold">PIN: {order.pin}</span>
                        </div>

                        <button
                          onClick={() => {
                            setActivePickupPass(order);
                            setIsConsumerProfileOpen(false);
                          }}
                          className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>{isReady ? 'View QR Pass' : 'Receipt Pass'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: PROFILE & ADDRESS DETAILS */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
                <div className="font-bold text-slate-300 text-sm flex items-center gap-1.5">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>Student Credentials &amp; Identification</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Full Name</span>
                    <p className="font-bold text-white text-xs mt-0.5">{currentConsumer.name}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Student Roll / ID</span>
                    <p className="font-mono font-bold text-emerald-400 text-xs mt-0.5">{currentConsumer.studentId}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Official University Email</span>
                    <p className="text-slate-300 text-xs mt-0.5 break-all">{currentConsumer.email}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Contact Mobile</span>
                    <p className="text-slate-300 text-xs mt-0.5">{currentConsumer.phone}</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="font-bold text-slate-300 text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Hostel / Campus Pickup Address</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-xs pt-1">
                  {currentConsumer.hostelAddress}
                </p>
                <div className="text-[11px] text-emerald-400 mt-2 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Verified Campus Geofence: Walking distance to all partner stores</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SWITCH DEMO PROFILES */}
          {activeTab === 'switch' && (
            <div className="space-y-3">
              <div className="text-xs text-slate-400 mb-2">
                Select any of the <strong>{DEMO_CONSUMERS.length} pre-loaded demo student accounts</strong> across 4 university hubs:
              </div>

              {DEMO_CONSUMERS.map(c => {
                const isSelected = c.id === currentConsumer.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      loginConsumer(c.id);
                      setActiveTab('orders');
                    }}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-emerald-500/15 border-emerald-500/50 shadow-md'
                        : 'bg-slate-950 border-slate-800 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <UserAvatar
                        src={c.avatar}
                        name={c.name}
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-white truncate">{c.name}</h4>
                          {isSelected && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-slate-950">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 truncate">{c.program}</p>
                        <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                          {c.campusName} • {c.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pl-14 sm:pl-0">
                      <div className="text-xs font-mono font-bold text-emerald-400">
                        Saved {formatINR(c.totalSavedINR)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {c.rescuedMealsCount} meals saved
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
