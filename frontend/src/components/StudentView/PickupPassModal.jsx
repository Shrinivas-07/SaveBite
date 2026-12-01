import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/pricingEngine';
import QRCode from 'qrcode';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  QrCode, 
  Copy, 
  Check,
  Zap,
  Leaf
} from 'lucide-react';

export default function PickupPassModal() {
  const { activePickupPass, setActivePickupPass, verifyOrder } = useApp();
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copiedPin, setCopiedPin] = useState(false);

  useEffect(() => {
    if (activePickupPass) {
      QRCode.toDataURL(activePickupPass.qrPayload || activePickupPass.id, {
        width: 260,
        margin: 2,
        color: {
          dark: '#020617',
          light: '#ffffff'
        }
      })
      .then(url => setQrDataUrl(url))
      .catch(err => console.error('QR code generation error:', err));
    }
  }, [activePickupPass]);

  if (!activePickupPass) return null;

  const isCollected = activePickupPass.status === 'COLLECTED';

  const copyPinToClipboard = () => {
    navigator.clipboard?.writeText(activePickupPass.pin);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  const handleSimulateScan = () => {
    verifyOrder(activePickupPass.pin);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Pass Header */}
        <div className={`p-4 text-center transition-colors ${
          isCollected ? 'bg-slate-800 text-slate-200' : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-wider uppercase font-extrabold bg-slate-950/30 px-2 py-0.5 rounded-full">
              Pass #{activePickupPass.id}
            </span>
            <button
              onClick={() => setActivePickupPass(null)}
              className="p-1 rounded-full bg-slate-950/20 hover:bg-slate-950/40 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-2">
            <h3 className="text-lg font-black tracking-tight">
              {isCollected ? 'Bag Collected' : 'Official SaveBite Pickup Pass'}
            </h3>
            <p className="text-xs opacity-90 mt-0.5">
              {isCollected ? 'Enjoy your fresh surplus meal!' : 'Present this code at counter to receive bag'}
            </p>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-6 flex flex-col items-center bg-slate-900">
          
          {/* Status Tag */}
          <div className="mb-4">
            {isCollected ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Handed Over at {activePickupPass.collectedAt || 'Counter'}
              </span>
            ) : (
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                READY FOR PICKUP
              </span>
            )}
          </div>

          {/* QR Code Container */}
          <div className="relative p-3 bg-white rounded-2xl shadow-xl flex items-center justify-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Pickup QR Pass"
                className={`w-48 h-48 rounded-lg ${isCollected ? 'grayscale opacity-40' : ''}`}
              />
            ) : (
              <div className="w-48 h-48 bg-slate-100 flex items-center justify-center text-slate-400 text-xs">
                Generating secure QR...
              </div>
            )}

            {isCollected && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 rounded-2xl">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-1" />
                <span className="text-white font-extrabold text-sm uppercase tracking-wider">
                  Verified & Redeemed
                </span>
              </div>
            )}
          </div>

          {/* Fallback 4-Digit PIN */}
          <div className="mt-4 text-center">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Backup Cashier PIN
            </div>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="text-3xl font-mono font-black tracking-widest text-emerald-400 bg-slate-950 px-4 py-1.5 rounded-xl border border-slate-800 shadow-inner">
                {activePickupPass.pin}
              </span>
              <button
                onClick={copyPinToClipboard}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Copy PIN"
              >
                {copiedPin ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Store & Bag Details */}
          <div className="w-full mt-5 bg-slate-950 p-4 rounded-2xl border border-slate-800/80 space-y-2 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Store</span>
                <div className="font-bold text-white text-sm">{activePickupPass.merchantName}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Paid</span>
                <div className="font-mono font-bold text-emerald-400 text-sm">
                  {formatINR(activePickupPass.paidPrice)}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-slate-400 text-[11px]">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Pickup: {activePickupPass.pickupWindow}
              </span>
              <span className="text-emerald-400 font-semibold">
                Saved {formatINR(activePickupPass.savedAmount)}
              </span>
            </div>
          </div>

        </div>

        {/* Demo Fast-Action for judges */}
        {!isCollected && (
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Demo Shortcut:
            </span>
            <button
              onClick={handleSimulateScan}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-sm"
            >
              Simulate Merchant Scan & Complete
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

