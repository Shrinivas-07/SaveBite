import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import BagCard from './BagCard';
import CampusMapView from './CampusMapView';
import OrderModal from './OrderModal';
import PickupPassModal from './PickupPassModal';
import { 
  Search, 
  Map, 
  Grid, 
  Filter, 
  Sparkles, 
  TrendingDown, 
  Flame, 
  Check, 
  Leaf,
  ShieldCheck,
  Compass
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
    simulatedTime
  } = useApp();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  const categories = ['All', 'Bakery & Pastries', 'Artisan Breads', 'Cafe Meals', 'Packaged Groceries'];
  const dietaryOptions = ['All', 'Pure Veg', 'Eggless'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Campus Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-950 border border-emerald-500/20 p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Rescue Engine • {currentCampus.name}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Stop Food Waste Tonight. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
              Get High-End Food at 50%–75% Off.
            </span>
          </h1>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Bakeries, dark stores, and student cafes around {currentCampus.landmark} liquidate their daily unsold inventory every night starting at 8:00 PM. Price drops dynamically until closing!
          </p>

          {/* Quick stats strip */}
          <div className="mt-5 flex flex-wrap gap-4 text-xs">
            <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold text-white">{campusBags.length} Stores Live Tonight</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-800">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-white">Up to 75% Markdown</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-bold text-white">Daily Freshness Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search, Filter & View Controls */}
      <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800/80 shadow-lg space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search surprise bags, croissants, dark stores, cafe meals..."
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center justify-between sm:justify-end gap-2">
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

        {/* Filter Categories Chips */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mr-1 hidden sm:inline">
              Category:
            </span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-slate-100 text-slate-950 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dietary Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline">
              Diet:
            </span>
            {dietaryOptions.map(diet => (
              <button
                key={diet}
                onClick={() => setFilterDietary(diet)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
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
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-12 text-center max-w-md mx-auto">
              <Compass className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No surprise bags match your filters</h3>
              <p className="text-xs text-slate-400 mt-1">Try resetting the category filter or searching for another campus item.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setFilterDietary('All'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
