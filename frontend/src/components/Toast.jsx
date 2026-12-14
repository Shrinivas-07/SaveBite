import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast() {
  const { notification, dismissToast } = useApp();

  if (!notification) return null;

  const isSuccess = notification.type === 'success';
  const isInfo = notification.type === 'info';

  return (
    <div className="fixed bottom-20 md:bottom-5 left-3 right-3 sm:left-auto sm:right-5 z-50 sm:max-w-sm animate-fade-in">
      <div className={`p-3.5 sm:p-4 rounded-2xl border shadow-2xl backdrop-blur-md flex items-start gap-3 ${
        isSuccess
          ? 'bg-slate-900/95 border-emerald-500/50 text-white shadow-emerald-500/10'
          : isInfo
          ? 'bg-slate-900/95 border-amber-500/50 text-white shadow-amber-500/10'
          : 'bg-slate-900/95 border-red-500/50 text-white shadow-red-500/10'
      }`}>
        <div className={`p-1.5 rounded-xl shrink-0 ${
          isSuccess
            ? 'bg-emerald-500/20 text-emerald-400'
            : isInfo
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-red-500/20 text-red-400'
        }`}>
          {isSuccess ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-white">{notification.title}</h4>
          <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{notification.message}</p>
        </div>
        {dismissToast && (
          <button
            onClick={dismissToast}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
