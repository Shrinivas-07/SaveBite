import React from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Play, Pause, FastForward, Sparkles, TrendingDown, Info } from 'lucide-react';
import { timeToMinutes, minutesToDisplayTime } from '../utils/pricingEngine';

export default function TimeSimulatorBar() {
  const { 
    simulatedTime, 
    setSimulatedTime, 
    isPlayingSimulation, 
    setIsPlayingSimulation 
  } = useApp();

  const presets = [
    { time: '20:00', label: '8:00 PM', discount: '50% Off (Window Opens)' },
    { time: '21:00', label: '9:00 PM', discount: '60% Off (Markdown 1)' },
    { time: '21:30', label: '9:30 PM', discount: '68% Off (Surplus Rush)' },
    { time: '22:00', label: '10:00 PM', discount: '75% Off (Floor Price / Last Call)' }
  ];

  const currentMinutes = timeToMinutes(simulatedTime);
  const startMinutes = timeToMinutes('20:00');
  const endMinutes = timeToMinutes('22:30');
  const totalRange = endMinutes - startMinutes;
  const progressPercent = Math.min(100, Math.max(0, ((currentMinutes - startMinutes) / totalRange) * 100));

  return (
    <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-2.5 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left: Clock Badge & Playback */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Clock className="w-4 h-4 animate-spin-slow" />
            <span className="text-xs font-mono font-bold tracking-wider">
              SIMULATED CLOCK: {minutesToDisplayTime(currentMinutes)}
            </span>
          </div>

          <button
            onClick={() => setIsPlayingSimulation(!isPlayingSimulation)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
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
                <span>Auto Decay Live</span>
              </>
            )}
          </button>
        </div>

        {/* Center: Presets */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider hidden lg:block mr-1">
            Jump To:
          </div>
          {presets.map(p => {
            const isActive = simulatedTime === p.time;
            return (
              <button
                key={p.time}
                onClick={() => {
                  setSimulatedTime(p.time);
                  setIsPlayingSimulation(false);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/30'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
                }`}
              >
                <span>{p.label}</span>
                <span className={`text-[10px] ${isActive ? 'text-slate-950/80' : 'text-emerald-400'}`}>
                  ({p.discount.split(' ')[0]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Pitch explanation */}
        <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400 bg-slate-950/60 px-3 py-1 rounded-lg border border-slate-800">
          <TrendingDown className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            <strong className="text-slate-200">Innovation Demo Engine:</strong> Algorithmic price decay accelerates towards 10:00 PM closing.
          </span>
        </div>

      </div>
    </div>
  );
}

