import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import TimeSimulatorBar from './components/TimeSimulatorBar';
import StudentMarketplace from './components/StudentView/StudentMarketplace';
import MerchantDashboard from './components/MerchantView/MerchantDashboard';
import GrantImpactDashboard from './components/GrantView/GrantImpactDashboard';
import OrdersDrawer from './components/StudentView/OrdersDrawer';
import ConsumerProfileModal from './components/ConsumerProfile/ConsumerProfileModal';
import MerchantLoginModal from './components/MerchantView/MerchantLoginModal';
import Toast from './components/Toast';
import SaveBiteLogo from './components/SaveBiteLogo';
import { Leaf, Award } from 'lucide-react';

function AppContent() {
  const { currentRole, currentCampus } = useApp();
  const [isOrdersDrawerOpen, setIsOrdersDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 pb-20 md:pb-0 overflow-x-clip">

      {/* Top Navbar with Unified Brand Logo, Campus Switcher & Profile controls */}
      <Navbar onOpenOrdersDrawer={() => setIsOrdersDrawerOpen(true)} />

      {/* Dynamic Price Decay & Time Simulator Bar */}
      <TimeSimulatorBar />

      {/* Role-Specific Content Area */}
      <main className="flex-1">
        {currentRole === 'student' && <StudentMarketplace />}
        {currentRole === 'merchant' && <MerchantDashboard />}
        {currentRole === 'grant' && <GrantImpactDashboard />}
      </main>

      {/* Slide-over Orders & Pickup Pass Drawer */}
      <OrdersDrawer
        isOpen={isOrdersDrawerOpen}
        onClose={() => setIsOrdersDrawerOpen(false)}
      />

      {/* Blinkit / Zomato style Consumer Profile Modal */}
      <ConsumerProfileModal />

      {/* Multi-Merchant Demo Login & Switcher Modal */}
      <MerchantLoginModal />

      {/* Global Notifications */}
      <Toast />

      {/* Footer */}
      <footer className="mt-10 sm:mt-16 border-t border-slate-900 bg-slate-950 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <SaveBiteLogo className="w-6 h-6 shrink-0" />
            <span className="font-bold text-white">Save<span className="text-emerald-400">Bite</span></span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">24/7 Expiry &amp; Dynamic Surplus Marketplace</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-slate-400">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              Circular Food Economy
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Award className="w-3.5 h-3.5 text-purple-400" />
              University Innovation Prototype
            </span>
          </div>

          <div className="text-[11px] text-slate-400">
            Active Hub: <strong className="text-slate-200">{currentCampus.name}</strong>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
