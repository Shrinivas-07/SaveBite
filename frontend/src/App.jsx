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
import { Leaf, Award, ShieldCheck, Heart } from 'lucide-react';

function AppContent() {
  const { currentRole, currentCampus } = useApp();
  const [isOrdersDrawerOpen, setIsOrdersDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      
      {/* Top Navbar with Profile & Campus controls */}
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

      {/* 5-Merchant Demo Login & Switcher Modal */}
      <MerchantLoginModal />

      {/* Global Notifications */}
      <Toast />

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-900 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">Save<span className="text-emerald-400">Bite</span></span>
            <span>•</span>
            <span>24/7 Expiry & Dynamic Surplus Marketplace Prototype</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-slate-400">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              Circular Food Economy
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Award className="w-3.5 h-3.5 text-purple-400" />
              University Innovation Program Prototype
            </span>
          </div>

          <div className="text-[11px] text-slate-400">
            Piloted at <strong>{currentCampus.name}</strong>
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
