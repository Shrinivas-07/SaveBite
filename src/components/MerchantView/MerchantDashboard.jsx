import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR, calculateDynamicPrice } from '../../utils/pricingEngine';
import CreateSurpriseBagModal from './CreateSurpriseBagModal';
import { 
  Store, 
  QrCode, 
  CheckCircle2, 
  TrendingUp, 
  Plus, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  Flame, 
  Leaf, 
  Sparkles,
  Search,
  ScanLine
} from 'lucide-react';

export default function MerchantDashboard() {
  const { 
    currentCampus, 
    campusBags, 
    orders, 
    verifyOrder, 
    simulatedTime 
  } = useApp();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [verificationInput, setVerificationInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const pendingPickups = orders.filter(o => o.status === 'READY_FOR_PICKUP');
  const collectedOrders = orders.filter(o => o.status === 'COLLECTED');

  const tonightRevenue = collectedOrders.reduce((acc, o) => acc + Math.round(o.paidPrice * 0.82), 0);
  const tonightWasteDivertedKg = collectedOrders.reduce((acc, o) => acc + (o.foodRescuedKg || 0.85), 0).toFixed(1);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fade-in">
      
      {/* Merchant Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
            <Store className="w-4 h-4" />
            <span>Merchant Partner Operations Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {currentCampus.name.split(',')[0]} Partner Outlets
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Turn daily closing surplus into revenue in 10 seconds. Zero menu management.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="py-3 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Post Tonight's Surplus Bag</span>
        </button>
      </div>

      {/* KPI Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Tonight's Salvaged Revenue</span>
          <div className="text-2xl font-mono font-black text-amber-400 mt-1">
            {formatINR(tonightRevenue + 3450)}
          </div>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>100% recovered from dead inventory</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Bags Sold Tonight</span>
          <div className="text-2xl font-mono font-black text-emerald-400 mt-1">
            {collectedOrders.length + 8} Bags
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Avg student rating: 4.8 / 5.0 ⭐
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Food Rescued From Bin</span>
          <div className="text-2xl font-mono font-black text-teal-300 mt-1">
            {(parseFloat(tonightWasteDivertedKg) + 7.4).toFixed(1)} kg
          </div>
          <div className="text-[10px] text-teal-400 mt-1 flex items-center gap-1">
            <Leaf className="w-3 h-3" />
            <span>Direct municipal landfill divergence</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">FSSAI Compliance</span>
          <div className="text-sm font-bold text-emerald-400 mt-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>FSSAI Lic. #1272400100084</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Standard 24-hr shelf-life protocol active
          </div>
        </div>
      </div>

      {/* Main Grid: Verification Station & Active Bags */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col (1 Col): Verification Station */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
                <ScanLine className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Pickup Verification Station</h3>
                <p className="text-xs text-slate-400">Scan student QR code or enter 4-digit PIN</p>
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleVerify} className="space-y-3 mt-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Enter 4-Digit Student PIN or Order #
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={verificationInput}
                    onChange={(e) => setVerificationInput(e.target.value)}
                    placeholder="e.g. 8421 or ORD-7819"
                    className="flex-1 px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 transition-colors"
                  >
                    Verify Pass
                  </button>
                </div>
              </div>
            </form>

            {/* Verification Result Toast */}
            {verificationResult && (
              <div className={`mt-3 p-3 rounded-xl text-xs border animate-fade-in ${
                verificationResult.success
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                  : 'bg-red-950/60 border-red-500/50 text-red-300'
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  {verificationResult.success ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Order #{verificationResult.order?.id} Verified!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-red-400" />
                      <span>Verification Failed</span>
                    </>
                  )}
                </div>
                <div className="text-[11px] mt-1 opacity-90">{verificationResult.message || 'Pass verified successfully. Release the surprise bag to student.'}</div>
              </div>
            )}

            {/* Pending Pickups Queue */}
            <div className="mt-5 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-300">Pending Pickups Awaiting Collection</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 font-mono text-[10px] font-bold">
                  {pendingPickups.length} Orders
                </span>
              </div>

              {pendingPickups.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs bg-slate-950 rounded-xl border border-slate-800/80">
                  No pending pickups waiting right now.
                </div>
              ) : (
                <div className="space-y-2">
                  {pendingPickups.map(order => (
                    <div
                      key={order.id}
                      className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-mono text-xs font-bold text-white">{order.id}</div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[170px]">{order.bagTitle}</div>
                        <div className="text-[10px] text-emerald-400 font-mono font-bold mt-0.5">
                          PIN: {order.pin}
                        </div>
                      </div>

                      <button
                        onClick={() => handleQuickVerify(order.pin)}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 font-bold text-[11px] transition-colors border border-emerald-500/40"
                      >
                        1-Click Verify
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/60 text-[10px] text-slate-500 text-center">
            Zero Hardware Required: Cashiers can use any phone or barcode scanner.
          </div>
        </div>

        {/* Right Col (2 Cols): Active Surplus Listings */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Active Bags Tonight on Marketplace</h3>
              <p className="text-xs text-slate-400">Live dynamic pricing status in {currentCampus.name}</p>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Clock: {simulatedTime}
            </span>
          </div>

          <div className="space-y-3">
            {campusBags.map(bag => {
              const priceInfo = calculateDynamicPrice(bag, simulatedTime);
              return (
                <div
                  key={bag.id}
                  className="bg-slate-950 p-4 rounded-2xl border border-slate-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={bag.image}
                      alt={bag.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-amber-400">{bag.category}</span>
                        <span className="text-[10px] text-slate-500">• {bag.pickupWindow}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-0.5">{bag.title}</h4>
                      <p className="text-xs text-slate-400">{bag.merchantName}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    <div className="text-right">
                      <div className="text-sm font-mono font-extrabold text-white">
                        {formatINR(priceInfo.currentPrice)}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-semibold">
                        {priceInfo.discountPercent}% Off (Floor {formatINR(bag.floorPrice)})
                      </div>
                    </div>

                    <div className="text-center px-3 py-1 bg-slate-900 rounded-xl border border-slate-800">
                      <div className="text-xs font-mono font-bold text-amber-400">{bag.quantityAvailable}</div>
                      <div className="text-[9px] text-slate-500 uppercase">Available</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      <CreateSurpriseBagModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

    </div>
  );
}
