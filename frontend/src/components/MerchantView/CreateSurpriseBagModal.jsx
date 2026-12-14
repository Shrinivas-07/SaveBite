import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/pricingEngine';
import { 
  X, 
  Sparkles, 
  Plus, 
  Trash2, 
  Package, 
  Clock, 
  Calendar, 
  Leaf, 
  Flame, 
  ArrowRight,
  Zap,
  Moon,
  Info
} from 'lucide-react';

const PRESET_TEMPLATES = [
  {
    type: '24_7_EXPIRY_GROCERY',
    category: 'Packaged Groceries',
    title: 'Near-Expiry Dairy & Breakfast Essentials Combo',
    retail: 480,
    floor: 150,
    dietary: 'Vegetarian',
    mfg: '20 Oct 2026',
    exp: '30 Oct 2026',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
    description: '100% factory-sealed dairy staples and breakfast items reaching Best Before date.',
    items: [
      { name: 'Amul Taaza Toned Milk (1 Litre)', qty: '1 unit', exp: '31 Oct 2026' },
      { name: 'Epigamia Blueberry Greek Yogurt (120g)', qty: '2 tubs', exp: '29 Oct 2026' },
      { name: 'Multigrain Energy Snack Bar (40g)', qty: '2 bars', exp: '05 Nov 2026' }
    ]
  },
  {
    type: 'NIGHT_SURPLUS_BAG',
    category: 'Bakery & Pastries',
    title: 'Evening Artisan Pastry & Savory Surprise Bag',
    retail: 450,
    floor: 120,
    dietary: 'Pure Veg',
    mfg: 'Today (2:00 PM)',
    exp: 'Tomorrow (24h shelf-life)',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    description: 'Freshly baked pastries, croissants, and savory herb patties from today afternoon baking batch.',
    items: [
      { name: 'Belgian Chocolate Truffle Pastry Slices', qty: '2 pcs', exp: 'Within 24 Hours' },
      { name: 'Stuffed Masala Veg Puff Patties', qty: '2 pcs', exp: 'Within 24 Hours' },
      { name: 'Butter Garlic Bread Loaf', qty: '1 loaf', exp: 'Within 24 Hours' }
    ]
  },
  {
    type: '24_7_EXPIRY_GROCERY',
    category: 'Artisan Breads',
    title: 'Whole Wheat Sourdough & Muffin Box',
    retail: 520,
    floor: 160,
    dietary: 'Eggless / Veg',
    mfg: '24 Oct 2026',
    exp: '29 Oct 2026',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
    description: 'High-fiber artisan whole wheat sourdough and fresh blueberry muffins near 5-day freshness window.',
    items: [
      { name: 'Multigrain Sourdough Boule (400g)', qty: '1 loaf', exp: '29 Oct 2026' },
      { name: 'Blueberry Streusel Muffins', qty: '3 pcs', exp: '29 Oct 2026' }
    ]
  }
];

export default function CreateSurpriseBagModal({ isOpen, onClose }) {
  const { currentCampus, currentMerchant, addMerchantBag } = useApp();

  const [listingType, setListingType] = useState('24_7_EXPIRY_GROCERY'); // '24_7_EXPIRY_GROCERY' | 'NIGHT_SURPLUS_BAG'
  const [title, setTitle] = useState(PRESET_TEMPLATES[0].title);
  const [category, setCategory] = useState(PRESET_TEMPLATES[0].category);
  const [dietary, setDietary] = useState(PRESET_TEMPLATES[0].dietary);
  const [mfgDate, setMfgDate] = useState(PRESET_TEMPLATES[0].mfg);
  const [expiryDate, setExpiryDate] = useState(PRESET_TEMPLATES[0].exp);
  const [imageUrl, setImageUrl] = useState(PRESET_TEMPLATES[0].image);
  const [originalPrice, setOriginalPrice] = useState(PRESET_TEMPLATES[0].retail);
  const [floorPrice, setFloorPrice] = useState(PRESET_TEMPLATES[0].floor);
  const [quantity, setQuantity] = useState(4);
  const [description, setDescription] = useState(PRESET_TEMPLATES[0].description);
  const [pickupWindow, setPickupWindow] = useState('Open 24/7 for Pickup');

  // Peek Items list (specific food items)
  const [itemsList, setItemsList] = useState(PRESET_TEMPLATES[0].items);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('1 unit');
  const [newItemExp, setNewItemExp] = useState(expiryDate);

  if (!isOpen) return null;

  const handleApplyPreset = (preset) => {
    setListingType(preset.type);
    setTitle(preset.title);
    setCategory(preset.category);
    setDietary(preset.dietary);
    setMfgDate(preset.mfg);
    setExpiryDate(preset.exp);
    setImageUrl(preset.image);
    setOriginalPrice(preset.retail);
    setFloorPrice(preset.floor);
    setDescription(preset.description);
    setItemsList(preset.items);
    setPickupWindow(preset.type === 'NIGHT_SURPLUS_BAG' ? '9:30 PM – 10:30 PM' : 'Open 24/7 for Pickup');
  };

  const handleAddItem = () => {
    if (!newItemName.trim()) return;
    setItemsList([
      ...itemsList,
      {
        name: newItemName.trim(),
        qty: newItemQty.trim() || '1 unit',
        exp: newItemExp || expiryDate
      }
    ]);
    setNewItemName('');
    setNewItemQty('1 unit');
  };

  const handleRemoveItem = (index) => {
    setItemsList(itemsList.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addMerchantBag({
      title,
      category,
      listingType,
      dietary,
      mfgDate,
      expiryDate,
      daysUntilExpiry: listingType === 'NIGHT_SURPLUS_BAG' ? 1 : 3,
      expiryHighlight: listingType === 'NIGHT_SURPLUS_BAG' ? 'Daily Fresh Bake • 24h Window' : `Best Before ${expiryDate}`,
      expirySeverity: listingType === 'NIGHT_SURPLUS_BAG' ? 'critical' : 'medium',
      image: imageUrl,
      originalPrice,
      floorPrice,
      quantityAvailable: quantity,
      description,
      pickupWindow,
      itemsExpected: itemsList.length > 0 ? itemsList : [{ name: title, qty: '1 unit', exp: expiryDate }]
    });

    onClose();
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🏪</span>
              <h3 className="text-base font-bold text-white">List Product / Surplus Inventory</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Posting as: <strong className="text-amber-400">{currentMerchant.name}</strong> ({currentMerchant.email})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5">

          {/* Market Target Mode Switcher */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-2">
              Select Market Type:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  setListingType('24_7_EXPIRY_GROCERY');
                  setPickupWindow('Open 24/7 for Pickup');
                }}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  listingType === '24_7_EXPIRY_GROCERY'
                    ? 'bg-amber-500/15 border-amber-500/50 text-white shadow-lg'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className={`p-2 rounded-xl ${listingType === '24_7_EXPIRY_GROCERY' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                  <Zap className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <div className="text-xs font-bold">24/7 Expiry Staples</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Dairy, groceries, beverages with days to expiry</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setListingType('NIGHT_SURPLUS_BAG');
                  setPickupWindow('9:30 PM – 10:30 PM');
                }}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  listingType === 'NIGHT_SURPLUS_BAG'
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-white shadow-lg'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className={`p-2 rounded-xl ${listingType === 'NIGHT_SURPLUS_BAG' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">Night Deal (Closing Bag)</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Bakery & cafe evening fresh surplus at 8 PM</div>
                </div>
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Quick Presets:</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {PRESET_TEMPLATES.map((p, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleApplyPreset(p)}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-left text-xs whitespace-nowrap transition-colors"
                >
                  <span className="text-amber-400 font-bold">{p.category}:</span> {p.title.split(' ')[0]} {p.title.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Product / Bag Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Packaged Groceries">Packaged Groceries</option>
                <option value="Bakery & Pastries">Bakery & Pastries</option>
                <option value="Artisan Breads">Artisan Breads</option>
                <option value="Cafe Meals">Cafe Meals</option>
                <option value="Fine Pastries">Fine Pastries</option>
                <option value="Healthy & Beverages">Healthy &amp; Beverages</option>
              </select>
            </div>
          </div>

          {/* HIGHLIGHTED EXPIRY & MANUFACTURE DATES */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Transparent Date Tagging (FSSAI Requirement)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Manufacture Date (MFG)
                </label>
                <input
                  type="text"
                  value={mfgDate}
                  onChange={(e) => setMfgDate(e.target.value)}
                  placeholder="e.g. 24 Oct 2026 or Today 2 PM"
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-amber-400 block mb-1">
                  Expiry / Best Before Date (EXP)
                </label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  placeholder="e.g. 30 Oct 2026 or Tomorrow 24h"
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-amber-500/50 rounded-xl text-xs font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* PEEK ITEMS SECTION (SPECIFIC FOOD NAMES) */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-emerald-400" />
                  <span>"Peek Items" Breakdown (Specific Food Names)</span>
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Specify exactly what foods are included so consumers can peek inside
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 font-bold">
                {itemsList.length} items
              </span>
            </div>

            {/* List of current items */}
            <div className="space-y-2">
              {itemsList.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs"
                >
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-white">{item.name}</span>
                    <span className="text-slate-400 ml-2">({item.qty})</span>
                    <span className="text-amber-400 ml-2 text-[11px]">• Exp: {item.exp}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(idx)}
                    className="p-1 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Item Row */}
            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="Specific item name (e.g. Amul Taaza Milk 1L)"
                className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <input
                type="text"
                value={newItemQty}
                onChange={(e) => setNewItemQty(e.target.value)}
                placeholder="Qty (e.g. 2 pcs)"
                className="w-full sm:w-24 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={handleAddItem}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Original MRP (₹)
              </label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                required
                min="50"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-emerald-400 block mb-1">
                Floor Price (₹)
              </label>
              <input
                type="number"
                value={floorPrice}
                onChange={(e) => setFloorPrice(e.target.value)}
                required
                min="20"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-emerald-400 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-amber-400 block mb-1">
                Bags / Stock Qty
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                min="1"
                max="50"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-amber-400 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Product Image URL & Pickup Window */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Product Image URL
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Pickup Window
              </label>
              <input
                type="text"
                value={pickupWindow}
                onChange={(e) => setPickupWindow(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <span>Publish to SaveBite Marketplace</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

        </form>

      </div>
    </div>
  );
}
