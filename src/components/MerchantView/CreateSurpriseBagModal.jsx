import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/pricingEngine';
import { 
  X, 
  Sparkles, 
  Plus, 
  Store, 
  Package, 
  Coffee, 
  ShoppingBag, 
  Check, 
  ArrowRight,
  Flame
} from 'lucide-react';

const PRESETS = [
  {
    category: 'Bakery & Pastries',
    title: 'Evening Artisan Pastry & Savory Bag',
    retail: 500,
    floor: 150,
    dietary: 'Pure Veg',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    description: 'Freshly baked pastries, croissants, and savory patties from today afternoon baking batch.',
    expected: ['2x Cream/Choco Pastries', '2x Veg Patties', '1x French Bread Loaf']
  },
  {
    category: 'Cafe Meals',
    title: 'Gourmet Cold Sandwich & Salad Box',
    retail: 450,
    floor: 130,
    dietary: 'Pure Veg',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    description: 'Fresh cold sandwiches, pasta salads, and dessert cups packed at closing.',
    expected: ['1x Gourmet Sub Sandwich', '1x Cold Pasta Salad Cup', '1x Dessert Tub']
  },
  {
    category: 'Packaged Groceries',
    title: 'Dark Store Dairy & Snacks Liquidation Bag',
    retail: 600,
    floor: 180,
    dietary: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&auto=format&fit=crop&q=80',
    description: 'Near-expiry branded yogurts, dips, chips, and fruit drinks with 7-10 days before expiry.',
    expected: ['2x Gourmet Yogurts', '2x Energy Snack Bars', '1x Juice Bottle']
  }
];

export default function CreateSurpriseBagModal({ isOpen, onClose }) {
  const { currentCampus, addMerchantBag } = useApp();

  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [merchantName, setMerchantName] = useState(`Campus Bakehouse (${currentCampus.city})`);
  const [title, setTitle] = useState(PRESETS[0].title);
  const [category, setCategory] = useState(PRESETS[0].category);
  const [dietary, setDietary] = useState(PRESETS[0].dietary);
  const [originalPrice, setOriginalPrice] = useState(PRESETS[0].retail);
  const [floorPrice, setFloorPrice] = useState(PRESETS[0].floor);
  const [quantity, setQuantity] = useState(4);
  const [pickupWindow, setPickupWindow] = useState('9:30 PM – 10:30 PM');

  if (!isOpen) return null;

  const handleSelectPreset = (preset, idx) => {
    setSelectedPresetIndex(idx);
    setTitle(preset.title);
    setCategory(preset.category);
    setDietary(preset.dietary);
    setOriginalPrice(preset.retail);
    setFloorPrice(preset.floor);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMerchantBag({
      merchantName,
      title,
      category,
      dietary,
      originalPrice,
      floorPrice,
      quantityAvailable: quantity,
      pickupWindow,
      image: PRESETS[selectedPresetIndex]?.image,
      itemsExpected: PRESETS[selectedPresetIndex]?.expected || ['Assorted daily surplus items']
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              ⚡
            </div>
            <div>
              <h3 className="text-base font-bold text-white">10-Second Surplus Bag Listing</h3>
              <p className="text-xs text-slate-400">Zero menu friction — list surprise bags in seconds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
          
          {/* Preset templates selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">
              Choose Quick Template Preset:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((p, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleSelectPreset(p, idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedPresetIndex === idx
                      ? 'bg-amber-500/15 border-amber-500/50 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-amber-400 truncate">{p.category.split(' ')[0]}</div>
                  <div className="text-xs font-bold text-white mt-0.5 truncate">{p.title.split(' ')[1] || 'Bag'}</div>
                  <div className="text-[10px] text-slate-400 mt-1">Retail {formatINR(p.retail)}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Store Name & Bag Title */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Store / Outlet Name
              </label>
              <input
                type="text"
                value={merchantName}
                onChange={(e) => setMerchantName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Surprise Bag Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Numbers: Retail vs Floor & Quantity */}
          <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Retail Value (₹)
              </label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                required
                min="100"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs font-bold text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Floor Price (₹)
              </label>
              <input
                type="number"
                value={floorPrice}
                onChange={(e) => setFloorPrice(e.target.value)}
                required
                min="50"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs font-bold text-emerald-400 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Total Bags
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                min="1"
                max="50"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs font-bold text-amber-400 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Pickup Window */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Dietary Preference
              </label>
              <select
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Pure Veg">Pure Veg</option>
                <option value="Eggless / Veg">Eggless / Veg</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Contains Egg">Contains Egg</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Pickup Window Tonight
              </label>
              <input
                type="text"
                value={pickupWindow}
                onChange={(e) => setPickupWindow(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Algorithm preview note */}
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-300 flex items-start gap-2">
            <Flame className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Dynamic Algorithm Active:</strong> Price will start at {formatINR(Math.round(originalPrice * 0.5))} (50% off) at 8:00 PM and progressively decay towards your {formatINR(floorPrice)} floor as closing time approaches.
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <span>Publish Bags to Campus App</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

        </form>

      </div>
    </div>
  );
}
