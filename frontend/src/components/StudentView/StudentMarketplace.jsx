import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import BagCard from './BagCard';
import CampusMapView from './CampusMapView';
import OrderModal from './OrderModal';
import PickupPassModal from './PickupPassModal';
import UserAvatar from '../UserAvatar';
import {
  Search,
  Map,
  Grid,
  Sparkles,
  Compass,
  Zap,
  Moon,
  Layers
} from 'lucide-react';

export default function StudentMarketplace() {
  const {
    currentCampus,
    filteredBags,
    campusBags,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filterDietary,
    setFilterDietary,
    marketModeFilter,
    setMarketModeFilter,
    currentConsumer,
    setIsConsumerProfileOpen
  } = useApp();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  const categories = [
    'All',
    'Packaged Groceries',
    'Bakery & Pastries',
    'Artisan Breads',
    'Cafe Meals',
    'Fine Pastries',
    'Healthy & Beverages'
  ];
  const dietaryOptions = ['All', 'Pure Veg', 'Eggless', 'Vegetarian'];

  const expiryGroceriesCount = campusBags.filter(b => b.listingType === '24_7_EXPIRY_GROCERY').length;
  const nightBagsCount = campusBags.filter(b => b.listingType === 'NIGHT_SURPLUS_BAG').length;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">

      {/* Campus Hero Banner */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950/75 via-slate-900 to-slate-950 border border-emerald-500/20 p-4 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-2.5 sm:mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="truncate max-w-[230px] sm:max-w-none">{currentCampus.name}</span>
            </span>

            <button
              onClick={() => setIsConsumerProfileOpen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[11px] sm:text-xs transition-colors"
            >
              <UserAvatar
                src={currentConsumer.avatar}
                name={currentConsumer.name}
                className="w-4 h-4 rounded-full"
              />
              <span>Hi, <strong>{currentConsumer.name.split(' ')[0]}</strong></span>
            </button>
          </div>

          <h1 className="text-xl sm:text-4xl font-black text-white tracking-tight leading-snug sm:leading-tight">
            Save Food. Cut Living Costs. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
              24/7 Near-Expiry Groceries &amp; Night Bags
            </span>
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
            Dark stores, bakeries, and cafes around {currentCampus.landmark} list fresh &amp; sealed surplus with transparent MFG and EXP dates at 50%–75% off.
          </p>

          {/* Quick stats strip */}
          <div className="mt-3.5 sm:mt-5 flex flex-wrap gap-2 sm:gap-3 text-[11px] sm:text-xs">
            <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-950/70 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold text-white">{campusBags.length} Live Offers</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-800">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-white">{expiryGroceriesCount} 24/7 Groceries</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-800">
              <Moon className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-bold text-white">{nightBagsCount} Night Bags</span>
            </div>
          </div>
        </div>
      </div>

      {/* 24/7 Expiry Groceries vs Night Deals Mode Filter Bar (Compact 3-col on mobile!) */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <button
          onClick={() => setMarketModeFilter('ALL')}
          className={`p-2.5 sm:p-3.5 rounded-2xl border text-left transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
            marketModeFilter === 'ALL'
              ? 'bg-slate-100 text-slate-950 border-white shadow-lg font-bold'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Layers className="w-4 h-4 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-extrabold leading-tight">All Deals</div>
              <div className={`text-[10px] hidden sm:block ${marketModeFilter === 'ALL' ? 'text-slate-600' : 'text-slate-500'}`}>
                Both 24/7 expiry &amp; night bags
              </div>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-black/10 self-start sm:self-center">
            {campusBags.length}
          </span>
        </button>

        <button
          onClick={() => setMarketModeFilter('24_7_EXPIRY_GROCERY')}
          className={`p-2.5 sm:p-3.5 rounded-2xl border text-left transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
            marketModeFilter === '24_7_EXPIRY_GROCERY'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg font-bold'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Zap className="w-4 h-4 fill-current shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-extrabold leading-tight">24/7 Expiry</div>
              <div className={`text-[10px] hidden sm:block ${marketModeFilter === '24_7_EXPIRY_GROCERY' ? 'text-slate-800' : 'text-slate-500'}`}>
                Dark stores &amp; FMCG staples
              </div>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-black/10 self-start sm:self-center">
            {expiryGroceriesCount}
          </span>
        </button>

        <button
          onClick={() => setMarketModeFilter('NIGHT_SURPLUS_BAG')}
          className={`p-2.5 sm:p-3.5 rounded-2xl border text-left transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
            marketModeFilter === 'NIGHT_SURPLUS_BAG'
              ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg font-bold'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Moon className="w-4 h-4 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-extrabold leading-tight">Night Bags</div>
              <div className={`text-[10px] hidden sm:block ${marketModeFilter === 'NIGHT_SURPLUS_BAG' ? 'text-slate-800' : 'text-slate-500'}`}>
                Bakery &amp; cafe closing deals
              </div>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-black/10 self-start sm:self-center">
            {nightBagsCount}
          </span>
        </button>
      </div>

      {/* Search, Filter & View Controls */}
      <div className="bg-slate-900/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-800/80 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">

          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search food, Amul milk, sourdough, cafe..."
              className="w-full pl-10 pr-4 py-2.5 sm:py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="text-[11px] text-slate-400 sm:hidden">
              Showing <strong className="text-white">{filteredBags.length}</strong> offers
            </span>
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'map'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                <span>Campus Map</span>
              </button>
            </div>
          </div>

        </div>

        {/* Filter Categories & Dietary Chips */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mr-1 hidden sm:inline shrink-0">
              Category:
            </span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 sm:py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-100 text-slate-950 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 scrollbar-none shrink-0">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline shrink-0">
              Diet:
            </span>
            {dietaryOptions.map(diet => (
              <button
                key={diet}
                onClick={() => setFilterDietary(diet)}
                className={`px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
                  filterDietary === diet
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Main Content: Map or Grid */}
      {viewMode === 'map' ? (
        <CampusMapView />
      ) : (
        <div>
          {filteredBags.length === 0 ? (
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 sm:p-12 text-center max-w-md mx-auto">
              <Compass className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No products match your filters</h3>
              <p className="text-xs text-slate-400 mt-1">
                Try resetting your filter or switching between 24/7 Expiry Deals and Night Bags.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setFilterDietary('All');
                  setMarketModeFilter('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredBags.map(bag => (
                <BagCard key={bag.id} bag={bag} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      <OrderModal />
      <PickupPassModal />

    </div>
  );
}
