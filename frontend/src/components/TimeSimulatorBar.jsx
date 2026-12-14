import React from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Play, Pause, TrendingDown } from 'lucide-react';
import { timeToMinutes, minutesToDisplayTime } from '../utils/pricingEngine';

export default function TimeSimulatorBar() {
  const {
    simulatedTime,
    setSimulatedTime,
    isPlayingSimulation,
    setIsPlayingSimulation
  } = useApp();

  const presets = [
    { time: '20:00', shortLabel: '8 PM', label: '8:00 PM', discount: '50%' },
    { time: '21:00', shortLabel: '9 PM', label: '9:00 PM', discount: '60%' },
    { time: '21:30', shortLabel: '9:30', label: '9:30 PM', discount: '68%' },
    { time: '22:00', shortLabel: '10 PM', label: '10:00 PM', discount: '75%' }
  ];

  const currentMinutes = timeToMinutes(simulatedTime);

  return (
    <div className="bg-slate-900/95 border-b border-slate-800/80 px-3 sm:px-4 py-2 sm:py-2.5 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 sm:gap-3">

        {/* Top / Left: Clock Badge & Live Auto-Decay */}
        <div className="flex items-center justify-between md:justify-start gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wide whitespace-nowrap">
              CLOCK: {minutesToDisplayTime(currentMinutes)}
            </span>
          </div>

          <button
            onClick={() => setIsPlayingSimulation(!isPlayingSimulation)}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
              isPlayingSimulation
                ? 'bg-amber-500 text-slate-950 animate-pulse'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
            }`}
            title="Auto-advance clock every 3 seconds to watch dynamic pricing decay live"
          >
            {isPlayingSimulation ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Auto Decay</span>
              </>
            )}
          </button>
        </div>

        {/* Center: Presets (All 4 fit neatly across mobile!) */}
        <div className="grid grid-cols-4 md:flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider hidden lg:inline mr-1 shrink-0">
            Jump To:
          </span>
          {presets.map(p => {
            const isActive = simulatedTime === p.time;
            return (
              <button
                key={p.time}
                onClick={() => {
                  setSimulatedTime(p.time);
                  setIsPlayingSimulation(false);
                }}
                className={`px-1.5 sm:px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors flex items-center justify-center gap-1 ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/30'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
                }`}
              >
                <span className="sm:hidden">{p.shortLabel}</span>
                <span className="hidden sm:inline">{p.label}</span>
                <span className={`text-[9px] sm:text-[10px] ${isActive ? 'text-slate-950/80 font-bold' : 'text-emerald-400'}`}>
                  {p.discount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Pitch explanation */}
        <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400 bg-slate-950/60 px-3 py-1 rounded-lg border border-slate-800 shrink-0">
          <TrendingDown className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            <strong className="text-slate-200">Dynamic Markdown:</strong> Price decays toward 10:00 PM closing.
          </span>
        </div>

      </div>
    </div>
  );
}
