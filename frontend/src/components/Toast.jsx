import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, X, Sparkles } from 'lucide-react';

export default function Toast() {
  const { notification } = useApp();

  if (!notification) return null;

  const isSuccess = notification.type === 'success';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full animate-fade-in">
      <div className={`p-4 rounded-2xl border shadow-2xl backdrop-blur-md flex items-start gap-3 ${
        isSuccess
          ? 'bg-slate-900/95 border-emerald-500/50 text-white shadow-emerald-500/10'
          : 'bg-slate-900/95 border-red-500/50 text-white shadow-red-500/10'
      }`}>
        <div className={`p-1.5 rounded-xl shrink-0 ${
          isSuccess ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isSuccess ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-white">{notification.title}</h4>
          <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{notification.message}</p>
        </div>
      </div>
    </div>
  );
}

