import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DEMO_MERCHANTS } from '../../data/mockData';
import { formatINR, calculateDynamicPrice } from '../../utils/pricingEngine';
import CreateSurpriseBagModal from './CreateSurpriseBagModal';
import MerchantLoginModal from './MerchantLoginModal';
import UserAvatar from '../UserAvatar';
import {
  Store,
  CheckCircle2,
  TrendingUp,
  Plus,
  AlertCircle,
  Leaf,
  ScanLine,
  Users,
  Package,
  ReceiptText
} from 'lucide-react';

export default function MerchantDashboard() {
  const {
    currentMerchant,
    setIsMerchantLoginModalOpen,
    merchantOrders,
    merchantPendingPickups,
    merchantCollectedOrders,
    merchantBags,
    verifyOrder,
    simulatedTime,
    isCreateBagModalOpen: isCreateModalOpen,
    setIsCreateBagModalOpen: setIsCreateModalOpen,
    merchantTab: activeTab,
    setMerchantTab: setActiveTab
  } = useApp();

  const [verificationInput, setVerificationInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const tonightRevenue = merchantCollectedOrders.reduce((acc, o) => acc + Math.round(o.paidPrice * 0.82), 0);
  const tonightWasteDivertedKg = merchantCollectedOrders.reduce((acc, o) => acc + (o.foodRescuedKg || 0.85), 0).toFixed(1);

  const handleVerify = (e) => {
    e.preventDefault();
    if (!verificationInput.trim()) return;

    const res = verifyOrder(verificationInput);
    setVerificationResult(res);
    if (res.success) {
      setVerificationInput('');
    }
  };

  const handleQuickVerify = (pin) => {
    const res = verifyOrder(pin);
    setVerificationResult(res);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6 animate-fade-in">

      {/* Merchant Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 sm:gap-4 min-w-0">
          <UserAvatar
            src={currentMerchant.avatar}
            name={currentMerchant.name}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl border-2 border-amber-500/40 shadow-lg"
            fallbackClass="bg-amber-500/20 text-amber-300 border-amber-500/40"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Merchant Operations Hub</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-black text-white leading-tight">
              {currentMerchant.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-slate-400 mt-1">
              <span className="font-mono text-amber-400 font-semibold break-all">{currentMerchant.email}</span>
              <span className="hidden sm:inline">•</span>
              <span className="text-emerald-400 font-mono">FSSAI #{currentMerchant.fssai}</span>
              <span className="hidden sm:inline">•</span>
              <span>{currentMerchant.campusName.split(',')[0]}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setIsMerchantLoginModalOpen(true)}
            className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>Switch ({DEMO_MERCHANTS.length} Demo)</span>
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl shadow-amber-500/20 flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Post New Item</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Cards (2x2 on Mobile, 4x1 on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Net Revenue</span>
          <div className="text-lg sm:text-2xl font-mono font-black text-amber-400 mt-1">
            {formatINR(tonightRevenue + (currentMerchant.totalRevenueSalvagedINR || 0))}
          </div>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span>82% direct bank payout</span>
          </div>
        </div>

        <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Orders Serviced</span>
          <div className="text-lg sm:text-2xl font-mono font-black text-emerald-400 mt-1">
            {merchantCollectedOrders.length + (currentMerchant.totalBagsRescued || 0)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Rating: {currentMerchant.rating} / 5.0 ⭐
          </div>
        </div>

        <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Food Rescued</span>
          <div className="text-lg sm:text-2xl font-mono font-black text-teal-300 mt-1">
            {(parseFloat(tonightWasteDivertedKg) + (currentMerchant.wasteDivertedKg || 0)).toFixed(1)} kg
          </div>
          <div className="text-[10px] text-teal-400 mt-1 flex items-center gap-1">
            <Leaf className="w-3 h-3 shrink-0" />
            <span>Landfill diversion verified</span>
          </div>
        </div>

        <div className="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Listings</span>
          <div className="text-lg sm:text-2xl font-mono font-black text-white mt-1">
            {merchantBags.length} Live
          </div>
          <div className="text-[10px] text-amber-400 mt-1 font-mono">
            {merchantPendingPickups.length} pickups pending
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">

        {/* Counter Verification Station */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
                <ScanLine className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white">Counter Verification</h3>
                <p className="text-xs text-slate-400">Enter 4-digit PIN or Order ID</p>
              </div>
            </div>

            <form onSubmit={handleVerify} className="space-y-3 mt-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Customer PIN (e.g. 8421)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={verificationInput}
                    onChange={(e) => setVerificationInput(e.target.value)}
                    placeholder="8421 or ORD-7819"
                    className="flex-1 min-w-0 px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 transition-colors"
                  >
                    Verify
                  </button>
                </div>
              </div>
            </form>

            {verificationResult && (
              <div className={`mt-3 p-3 rounded-xl text-xs border animate-fade-in ${
                verificationResult.success
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                  : 'bg-red-950/60 border-red-500/50 text-red-300'
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  {verificationResult.success ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Order #{verificationResult.order?.id} Verified!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Verification Notice</span>
                    </>
                  )}
                </div>
                <div className="text-[11px] mt-1 opacity-90">{verificationResult.message}</div>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-300">Awaiting Customer Pickup</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 font-mono text-[10px] font-bold">
                  {merchantPendingPickups.length} Waiting
                </span>
              </div>

              {merchantPendingPickups.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs bg-slate-950 rounded-xl border border-slate-800/80 px-3">
                  No pickups waiting right now for {currentMerchant.name}.
                </div>
              ) : (
                <div className="space-y-2">
                  {merchantPendingPickups.map(order => (
                    <div
                      key={order.id}
                      className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-xs font-bold text-white">{order.id}</div>
                        <div className="text-[11px] text-slate-300 font-medium truncate">{order.bagTitle}</div>
                        <div className="text-[10px] text-slate-400 truncate">Customer: {order.consumerName}</div>
                        <div className="text-[10px] text-emerald-400 font-mono font-bold mt-0.5">
                          PIN: {order.pin}
                        </div>
                      </div>

                      <button
                        onClick={() => handleQuickVerify(order.pin)}
                        className="px-2.5 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 font-bold text-[11px] transition-colors border border-emerald-500/40 shrink-0"
                      >
                        Handover
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/60 text-[10px] text-slate-500 text-center">
            Zero Hardware Required: Works on any smartphone or tablet at the counter.
          </div>
        </div>

        {/* Active Inventory OR Serviced Order History */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-col">

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === 'inventory'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                    : 'text-slate-400 hover:text-white bg-slate-950 border border-slate-800'
                }`}
              >
                Active Listings ({merchantBags.length})
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === 'history'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                    : 'text-slate-400 hover:text-white bg-slate-950 border border-slate-800'
                }`}
              >
                Order History ({merchantOrders.length})
              </button>
            </div>

            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Clock: {simulatedTime}
            </span>
          </div>

          {activeTab === 'inventory' && (
            <div className="space-y-3 flex-1 overflow-y-auto">
              {merchantBags.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <Package className="w-10 h-10 stroke-1 mx-auto mb-2 text-slate-600" />
                  <p className="text-xs font-semibold text-slate-400">No active products listed for this store.</p>
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="mt-3 px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
                  >
                    Post First Surplus Item
                  </button>
                </div>
              ) : (
                merchantBags.map(bag => {
                  const priceInfo = calculateDynamicPrice(bag, simulatedTime);
                  return (
                    <div
                      key={bag.id}
                      className="bg-slate-950 p-3.5 sm:p-4 rounded-2xl border border-slate-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <img
                          src={bag.image}
                          alt={bag.title}
                          className="w-14 h-14 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] uppercase font-bold text-amber-400">{bag.category}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                              {bag.listingType === '24_7_EXPIRY_GROCERY' ? '⚡ 24/7 Expiry' : '🌙 Night Deal'}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-white mt-0.5">{bag.title}</h4>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400 mt-1">
                            <span className="font-mono text-emerald-400 font-semibold">EXP: {bag.expiryDate}</span>
                            <span>•</span>
                            <span className="text-slate-500 font-mono">MFG: {bag.mfgDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 shrink-0">
                        <div className="sm:text-right">
                          <div className="text-sm font-mono font-extrabold text-white">
                            {formatINR(priceInfo.currentPrice)}
                          </div>
                          <div className="text-[10px] text-emerald-400 font-semibold">
                            {priceInfo.discountPercent}% Off (Floor {formatINR(bag.floorPrice)})
                          </div>
                        </div>

                        <div className="text-center px-3 py-1 bg-slate-900 rounded-xl border border-slate-800">
                          <div className="text-xs font-mono font-bold text-amber-400">{bag.quantityAvailable}</div>
                          <div className="text-[9px] text-slate-500 uppercase">Left</div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3 flex-1 overflow-y-auto">
              {merchantOrders.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <ReceiptText className="w-10 h-10 stroke-1 mx-auto mb-2 text-slate-600" />
                  <p className="text-xs font-semibold text-slate-400">No orders received yet for {currentMerchant.name}.</p>
                  <p className="text-[11px] text-slate-500 mt-1">Switch to Student view and reserve a bag from this store to test!</p>
                </div>
              ) : (
                merchantOrders.map(order => {
                  const isCollected = order.status === 'COLLECTED';
                  const merchantPayout = Math.round(order.paidPrice * 0.82);
                  return (
                    <div
                      key={order.id}
                      className="bg-slate-950 p-3.5 sm:p-4 rounded-2xl border border-slate-800/90 text-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-xs font-bold text-white">{order.id}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isCollected
                                ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-300 border border-amber-500/30 animate-pulse'
                            }`}>
                              {isCollected ? `HANDED OVER (${order.collectedAt || 'Counter'})` : 'WAITING PICKUP'}
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-white mt-1">{order.bagTitle}</h4>
                          <p className="text-slate-400 text-xs mt-0.5 break-all">
                            Customer: <strong className="text-slate-200">{order.consumerName}</strong>
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-[10px] text-slate-500 uppercase font-semibold">Net Payout</span>
                          <div className="text-base font-mono font-black text-amber-400 mt-0.5">
                            {formatINR(merchantPayout)}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">({formatINR(order.paidPrice)})</span>
                        </div>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-xl text-[11px] text-slate-300">
                        <span className="font-bold text-slate-400">Included: </span>
                        <span>{(order.itemsList || []).join(' • ')}</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-400">
                        <span>Payment: {order.paymentMode || 'UPI Instant'}</span>
                        <span className="font-mono text-emerald-400 font-bold">PIN: {order.pin}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

        </div>

      </div>

      <CreateSurpriseBagModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      <MerchantLoginModal />

    </div>
  );
}
