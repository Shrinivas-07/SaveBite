import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  CAMPUSES,
  DEMO_CONSUMERS,
  DEMO_MERCHANTS,
  INITIAL_BAGS,
  INITIAL_ORDERS,
  GRANT_METRICS
} from '../data/mockData';
import { calculateDynamicPrice } from '../utils/pricingEngine';
import { aggregateEsgMetrics } from '../utils/esgCalculator';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const AppContext = createContext();

const ROOT_NAV_SNAPSHOT = {
  role: 'student',
  marketView: 'grid',
  campusDropdown: false,
  ordersDrawer: false,
  consumerProfile: false,
  consumerProfileTab: 'orders',
  merchantLogin: false,
  createBagModal: false,
  selectedBagId: null,
  pickupPassId: null,
  merchantTab: 'inventory'
};

function shallowEqualNav(a, b) {
  const keys = Object.keys(ROOT_NAV_SNAPSHOT);
  for (const k of keys) {
    if (a[k] !== b[k]) return false;
  }
  return true;
}

export function AppProvider({ children }) {
  // Campus & Simulation state
  const [currentCampusId, setCurrentCampusId] = useState('shobhit-meerut');
  const [simulatedTime, setSimulatedTime] = useState('21:35');
  const [isPlayingSimulation, setIsPlayingSimulation] = useState(false);

  // Unified Step-by-Step Navigation State (synced with browser/WebView history)
  const [navState, setNavState] = useState(ROOT_NAV_SNAPSHOT);
  const navRef = useRef(ROOT_NAV_SNAPSHOT);
  const sbIndexRef = useRef(0);

  // Authentication State
  const [currentConsumer, setCurrentConsumer] = useState(DEMO_CONSUMERS[0]);
  const [currentMerchant, setCurrentMerchant] = useState(DEMO_MERCHANTS[0]);
  const [isMerchantLoggedIn, setIsMerchantLoggedIn] = useState(true);

  // Core Data State
  const [bags, setBags] = useState(INITIAL_BAGS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const bagsRef = useRef(bags);
  const ordersRef = useRef(orders);
  bagsRef.current = bags;
  ordersRef.current = orders;

  const [notification, setNotification] = useState(null);
  const toastTimerRef = useRef(null);

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterDietary, setFilterDietary] = useState('All');
  const [marketModeFilter, setMarketModeFilter] = useState('ALL');

  const currentCampus = CAMPUSES.find(c => c.id === currentCampusId) || CAMPUSES[0];

  // Toast notification helper (clears previous timer cleanly)
  const showToast = useCallback((title, message, type = 'success', durationMs = 4500) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setNotification({ title, message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setNotification(null);
      toastTimerRef.current = null;
    }, durationMs);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setNotification(null);
  }, []);

  // Push a forward navigation step into browser/WebView history
  const pushNavSnapshot = useCallback((patch) => {
    const next = { ...navRef.current, ...patch };
    if (shallowEqualNav(navRef.current, next)) return;

    sbIndexRef.current += 1;
    navRef.current = next;
    setNavState(next);
    try {
      window.history.pushState({ sbIndex: sbIndexRef.current, snapshot: next }, '');
    } catch {
      // Ignore history errors in restricted frames
    }
  }, []);

  // Replace current history step without adding a back entry
  const replaceNavSnapshot = useCallback((patch) => {
    const next = { ...navRef.current, ...patch };
    navRef.current = next;
    setNavState(next);
    try {
      window.history.replaceState({ sbIndex: sbIndexRef.current, snapshot: next }, '');
    } catch {
      // Ignore history errors
    }
  }, []);

  // Step backward 1 entry via history (or fallback to root/patch if already at sbIndex 0)
  const goBackStep = useCallback((fallbackPatch = null) => {
    if (sbIndexRef.current > 0) {
      window.history.back();
    } else if (fallbackPatch) {
      replaceNavSnapshot(fallbackPatch);
    }
  }, [replaceNavSnapshot]);

  // Initialize root history entry and handle hardware/browser Back (popstate) + Escape key + root exit prompt
  useEffect(() => {
    try {
      const existing = window.history.state;
      if (existing && typeof existing.sbIndex === 'number' && existing.snapshot) {
        sbIndexRef.current = existing.sbIndex;
        navRef.current = existing.snapshot;
        setNavState(existing.snapshot);
      } else {
        window.history.replaceState({ sbIndex: 0, snapshot: ROOT_NAV_SNAPSHOT }, '');
      }
    } catch {
      // Ignore
    }

    const handlePopState = (event) => {
      const state = event.state;
      if (state && typeof state.sbIndex === 'number' && state.snapshot) {
        sbIndexRef.current = state.sbIndex;
        navRef.current = state.snapshot;
        setNavState(state.snapshot);
      } else {
        sbIndexRef.current = 0;
        navRef.current = ROOT_NAV_SNAPSHOT;
        setNavState(ROOT_NAV_SNAPSHOT);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      const cur = navRef.current;
      if (
        cur.campusDropdown ||
        cur.createBagModal ||
        cur.merchantLogin ||
        cur.consumerProfile ||
        cur.pickupPassId ||
        cur.selectedBagId ||
        cur.ordersDrawer
      ) {
        goBackStep({
          campusDropdown: false,
          createBagModal: false,
          merchantLogin: false,
          consumerProfile: false,
          pickupPassId: null,
          selectedBagId: null,
          ordersDrawer: false
        });
      }
    };

    window.__savebiteHandleRootBack = () => {
      showToast('Press Back Again to Exit', 'Tap back once more within 2 seconds to minimize SaveBite.', 'info', 2000);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
      delete window.__savebiteHandleRootBack;
    };
  }, [goBackStep, showToast]);

  // Semantic Navigation Setters (preserve exact step-by-step history)
  const setCurrentRole = useCallback((role) => {
    if (navRef.current.role === role && !navRef.current.campusDropdown && !navRef.current.ordersDrawer && !navRef.current.consumerProfile && !navRef.current.merchantLogin && !navRef.current.createBagModal && !navRef.current.selectedBagId && !navRef.current.pickupPassId) {
      return;
    }
    pushNavSnapshot({
      role,
      campusDropdown: false,
      ordersDrawer: false,
      consumerProfile: false,
      merchantLogin: false,
      createBagModal: false,
      selectedBagId: null,
      pickupPassId: null
    });
  }, [pushNavSnapshot]);

  const setMarketViewMode = useCallback((mode) => {
    if (mode === navRef.current.marketView) return;
    if (mode === 'grid' && sbIndexRef.current > 0 && navRef.current.marketView === 'map') {
      goBackStep({ marketView: 'grid' });
    } else {
      pushNavSnapshot({ marketView: mode, campusDropdown: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setIsCampusDropdownOpen = useCallback((open) => {
    if (open === navRef.current.campusDropdown) return;
    if (open) {
      pushNavSnapshot({ campusDropdown: true });
    } else {
      goBackStep({ campusDropdown: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const selectCampus = useCallback((campusId) => {
    setCurrentCampusId(campusId);
    if (navRef.current.campusDropdown) {
      goBackStep({ campusDropdown: false });
    }
  }, [goBackStep]);

  const setIsOrdersDrawerOpen = useCallback((open) => {
    if (open === navRef.current.ordersDrawer) return;
    if (open) {
      pushNavSnapshot({ ordersDrawer: true, campusDropdown: false });
    } else {
      goBackStep({ ordersDrawer: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setIsConsumerProfileOpen = useCallback((open) => {
    if (open === navRef.current.consumerProfile) return;
    if (open) {
      pushNavSnapshot({ consumerProfile: true, consumerProfileTab: 'orders', campusDropdown: false });
    } else {
      goBackStep({ consumerProfile: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setConsumerProfileTab = useCallback((tab) => {
    if (tab === navRef.current.consumerProfileTab) return;
    pushNavSnapshot({ consumerProfileTab: tab });
  }, [pushNavSnapshot]);

  const setIsMerchantLoginModalOpen = useCallback((open) => {
    if (open === navRef.current.merchantLogin) return;
    if (open) {
      pushNavSnapshot({ merchantLogin: true, campusDropdown: false });
    } else {
      goBackStep({ merchantLogin: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setIsCreateBagModalOpen = useCallback((open) => {
    if (open === navRef.current.createBagModal) return;
    if (open) {
      pushNavSnapshot({ createBagModal: true, campusDropdown: false });
    } else {
      goBackStep({ createBagModal: false });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setMerchantTab = useCallback((tab) => {
    if (tab === navRef.current.merchantTab) return;
    pushNavSnapshot({ merchantTab: tab });
  }, [pushNavSnapshot]);

  const setSelectedBagForOrder = useCallback((bag) => {
    const nextId = bag ? bag.id : null;
    if (nextId === navRef.current.selectedBagId) return;
    if (nextId) {
      pushNavSnapshot({ selectedBagId: nextId, campusDropdown: false });
    } else {
      goBackStep({ selectedBagId: null });
    }
  }, [goBackStep, pushNavSnapshot]);

  const setActivePickupPass = useCallback((order) => {
    const nextId = order ? order.id : null;
    if (nextId === navRef.current.pickupPassId) return;
    if (nextId) {
      // Close any source drawer/modal atomically in one step so Back returns straight to that drawer/modal!
      pushNavSnapshot({
        ordersDrawer: false,
        consumerProfile: false,
        campusDropdown: false,
        pickupPassId: nextId
      });
    } else {
      goBackStep({ pickupPassId: null });
    }
  }, [goBackStep, pushNavSnapshot]);

  const selectedBagForOrder = navState.selectedBagId
    ? bags.find(b => b.id === navState.selectedBagId) || null
    : null;

  const activePickupPass = navState.pickupPassId
    ? orders.find(o => o.id === navState.pickupPassId) || null
    : null;

  // Sync with Backend API on mount if available
  useEffect(() => {
    async function syncWithBackend() {
      try {
        const remoteProducts = await api.getProducts();
        if (remoteProducts && Array.isArray(remoteProducts) && remoteProducts.length > 0) {
          setBags(remoteProducts);
        }
        const remoteOrders = await api.getOrders();
        if (remoteOrders && Array.isArray(remoteOrders) && remoteOrders.length > 0) {
          setOrders(remoteOrders);
        }
      } catch (err) {
        console.warn('Backend offline, running on client-side state mode:', err);
      }
    }
    syncWithBackend();
  }, []);

  // Auto-step simulation timer if playing
  useEffect(() => {
    let interval = null;
    if (isPlayingSimulation) {
      interval = setInterval(() => {
        setSimulatedTime(prevTime => {
          const [h, m] = prevTime.split(':').map(Number);
          let newM = m + 5;
          let newH = h;
          if (newM >= 60) {
            newM = 0;
            newH = (newH + 1) % 24;
          }
          if (newH > 22 || (newH === 22 && newM > 30)) {
            setIsPlayingSimulation(false);
            return '20:00';
          }
          return `${newH.toString().padStart(2, '0')}:${newM.toString().padStart(2, '0')}`;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlayingSimulation]);

  // Switch Consumer Profile
  const loginConsumer = (consumerId) => {
    const found = DEMO_CONSUMERS.find(c => c.id === consumerId);
    if (found) {
      setCurrentConsumer(found);
      setCurrentCampusId(found.campusId);
      showToast('Logged In Successfully', `Switched active profile to ${found.name} (${found.campusName.split(',')[0]})`, 'success');
      if (navRef.current.consumerProfileTab === 'switch' && sbIndexRef.current > 0) {
        goBackStep({ consumerProfileTab: 'orders' });
      }
    }
  };

  // Switch Merchant Profile
  const loginMerchant = (merchantId) => {
    const found = DEMO_MERCHANTS.find(m => m.id === merchantId);
    if (found) {
      setCurrentMerchant(found);
      setCurrentCampusId(found.campusId);
      setIsMerchantLoggedIn(true);
      showToast('Merchant Connected', `Switched portal to ${found.name} (${found.email})`, 'success');
      if (navRef.current.merchantLogin) {
        goBackStep({ merchantLogin: false });
      }
    }
  };

  const logoutMerchant = () => {
    setIsMerchantLoggedIn(false);
    showToast('Merchant Logged Out', 'Please select a business to access the merchant portal.', 'info');
  };

  // Place Order / Reserve Bag
  const reserveBag = (bag, paymentMode = 'UPI (Google Pay)') => {
    if (bag.quantityAvailable <= 0) {
      showToast('Item Sold Out', 'Sorry, another student just reserved this item!', 'error');
      return null;
    }

    const priceInfo = calculateDynamicPrice(bag, simulatedTime);
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    const savedAmount = bag.originalPrice - priceInfo.currentPrice;

    const itemsFormatted = (bag.itemsExpected || []).map(i => {
      if (typeof i === 'string') return i;
      return `${i.qty || '1x'} ${i.name} (Exp: ${i.exp || bag.expiryDate})`;
    });

    const newOrder = {
      id: orderId,
      consumerId: currentConsumer.id,
      consumerName: `${currentConsumer.name} (${currentConsumer.studentId})`,
      consumerEmail: currentConsumer.email,
      merchantId: bag.merchantId || currentMerchant.id,
      merchantName: bag.merchantName,
      campusId: bag.campusId,
      bagId: bag.id,
      bagTitle: bag.title,
      listingType: bag.listingType || '24_7_EXPIRY_GROCERY',
      expiryDate: bag.expiryDate || 'Best Before 3 Days',
      mfgDate: bag.mfgDate || 'Recent Batch',
      originalPrice: bag.originalPrice,
      paidPrice: priceInfo.currentPrice,
      savedAmount: savedAmount,
      co2SavedKg: bag.co2OffsetKg || 2.1,
      foodRescuedKg: bag.foodWeightKg || 0.85,
      pin: pin,
      qrPayload: `SAVEBITE:${orderId}:${bag.campusId}:PIN${pin}`,
      status: 'READY_FOR_PICKUP',
      pickupWindow: bag.pickupWindow,
      orderedAt: simulatedTime,
      paymentMode: paymentMode,
      itemsList: itemsFormatted
    };

    setBags(prevBags =>
      prevBags.map(b =>
        b.id === bag.id
          ? { ...b, quantityAvailable: Math.max(0, b.quantityAvailable - 1) }
          : b
      )
    );

    setCurrentConsumer(prev => ({
      ...prev,
      totalSavedINR: prev.totalSavedINR + savedAmount,
      co2PreventedKg: parseFloat((prev.co2PreventedKg + (bag.co2OffsetKg || 2.1)).toFixed(1)),
      rescuedMealsCount: prev.rescuedMealsCount + 1
    }));

    setOrders(prevOrders => [newOrder, ...prevOrders]);

    api.createOrder({
      productId: bag.id,
      consumerId: currentConsumer.id,
      paymentMode,
      simulatedTime
    }).catch(err => console.log('API sync notice:', err));

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    showToast(
      'Surplus Item Rescued!',
      `Order #${orderId} sent directly to ${bag.merchantName}. Show your QR pass upon pickup!`,
      'success'
    );

    // Replace the OrderModal history entry with PickupPass so Back doesn't re-open checkout
    replaceNavSnapshot({
      selectedBagId: null,
      pickupPassId: newOrder.id
    });
    return newOrder;
  };

  // Verify and mark order collected (Merchant action)
  const verifyOrder = (verificationInput) => {
    const cleanInput = verificationInput.trim().toUpperCase();

    const foundOrder = orders.find(o =>
      (o.merchantId === currentMerchant.id || !o.merchantId) &&
      (o.pin === cleanInput ||
       o.id.toUpperCase() === cleanInput ||
       (o.qrPayload && o.qrPayload.toUpperCase().includes(cleanInput)))
    );

    if (!foundOrder) {
      return {
        success: false,
        message: `No active order found for PIN/ID "${cleanInput}" under ${currentMerchant.name}. Check order details or switch to the matching merchant.`
      };
    }

    if (foundOrder.status === 'COLLECTED') {
      return { success: false, message: `Order #${foundOrder.id} was already collected at ${foundOrder.collectedAt || 'earlier'}.` };
    }

    setOrders(prevOrders =>
      prevOrders.map(o =>
        o.id === foundOrder.id
          ? { ...o, status: 'COLLECTED', collectedAt: simulatedTime }
          : o
      )
    );

    api.verifyOrder({
      pinOrId: cleanInput,
      merchantId: currentMerchant.id,
      simulatedTime
    }).catch(err => console.log('API sync notice:', err));

    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.5 }
      });
    } catch (e) {}

    showToast(
      'Order Handed Over & Verified!',
      `Release ${foundOrder.bagTitle} to ${foundOrder.consumerName}. ₹${Math.round(foundOrder.paidPrice * 0.82)} credited to ${currentMerchant.name}.`,
      'success'
    );

    return { success: true, order: foundOrder };
  };

  // Add new merchant bag/grocery listing
  const addMerchantBag = (bagData) => {
    const newBagId = `bag-${Date.now()}`;
    const origPrice = Number(bagData.originalPrice);
    const floorP = Number(bagData.floorPrice);

    const newBag = {
      id: newBagId,
      merchantId: currentMerchant.id,
      campusId: currentCampusId,
      merchantName: currentMerchant.name,
      merchantType: currentMerchant.type,
      merchantAddress: currentMerchant.address,
      distance: '0.3 km',
      coordinates: [currentCampus.coordinates[0] + 0.002, currentCampus.coordinates[1] + 0.002],
      rating: currentMerchant.rating || 4.8,
      reviewsCount: currentMerchant.reviewsCount || 12,
      title: bagData.title,
      category: bagData.category || 'Packaged Groceries',
      listingType: bagData.listingType || '24_7_EXPIRY_GROCERY',
      dietary: bagData.dietary || 'Pure Veg',
      mfgDate: bagData.mfgDate || 'Today',
      expiryDate: bagData.expiryDate || 'Best Before 3 Days',
      daysUntilExpiry: bagData.daysUntilExpiry || 3,
      expiryHighlight: bagData.expiryHighlight || `Best Before ${bagData.expiryDate}`,
      expirySeverity: bagData.expirySeverity || 'medium',
      description: bagData.description || 'Verified near-expiry surplus food/grocery with transparent shelf-life.',
      image: bagData.image || 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
      originalPrice: origPrice,
      floorPrice: floorP,
      currentPrice: Math.round(origPrice * 0.5),
      quantityAvailable: Number(bagData.quantityAvailable || 3),
      totalBagsToday: Number(bagData.quantityAvailable || 3),
      pickupWindow: bagData.pickupWindow || (bagData.listingType === 'NIGHT_SURPLUS_BAG' ? '9:30 PM – 10:30 PM' : 'Open 24/7 for Pickup'),
      status: 'ACTIVE',
      itemsExpected: bagData.itemsExpected || [
        { name: bagData.title, qty: '1 unit', mfg: bagData.mfgDate, exp: bagData.expiryDate }
      ],
      co2OffsetKg: 2.2,
      foodWeightKg: 0.9,
      pricingSchedule: [
        { time: '10:00', price: Math.round(origPrice * 0.5), discountPercent: 50, label: 'Initial Listing' },
        { time: '16:00', price: Math.round(origPrice * 0.38), discountPercent: 62, label: 'Mid Markdown' },
        { time: '20:30', price: Math.round(origPrice * 0.30), discountPercent: 70, label: 'Surplus Rush' },
        { time: '22:00', price: floorP, discountPercent: Math.round(((origPrice - floorP) / origPrice) * 100), label: 'Closing Floor' }
      ]
    };

    setBags(prev => [newBag, ...prev]);

    api.createProduct({
      ...bagData,
      merchantId: currentMerchant.id,
      campusId: currentCampusId
    }).catch(err => console.log('API sync notice:', err));

    showToast('Product Listed Successfully!', `"${newBag.title}" is now live on SaveBite for ${currentCampus.name}.`, 'success');
    return newBag;
  };

  // Filtered Bags for current campus & active filters
  const campusBags = bags.filter(b => b.campusId === currentCampusId);

  const filteredBags = campusBags.filter(bag => {
    const matchesSearch =
      bag.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bag.merchantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bag.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || bag.category === selectedCategory;
    const matchesDietary = filterDietary === 'All' || bag.dietary.toLowerCase().includes(filterDietary.toLowerCase());

    const matchesMode =
      marketModeFilter === 'ALL' ||
      (marketModeFilter === '24_7_EXPIRY_GROCERY' && bag.listingType === '24_7_EXPIRY_GROCERY') ||
      (marketModeFilter === 'NIGHT_SURPLUS_BAG' && bag.listingType === 'NIGHT_SURPLUS_BAG');

    return matchesSearch && matchesCategory && matchesDietary && matchesMode;
  });

  const consumerOrders = orders.filter(o => o.consumerId === currentConsumer.id);
  const merchantOrders = orders.filter(o => o.merchantId === currentMerchant.id);
  const merchantPendingPickups = merchantOrders.filter(o => o.status === 'READY_FOR_PICKUP');
  const merchantCollectedOrders = merchantOrders.filter(o => o.status === 'COLLECTED');
  const merchantBags = bags.filter(b => b.merchantId === currentMerchant.id);
  const esgMetrics = aggregateEsgMetrics(orders, GRANT_METRICS);

  return (
    <AppContext.Provider
      value={{
        currentCampus,
        currentCampusId,
        setCurrentCampusId,
        selectCampus,
        currentRole: navState.role,
        setCurrentRole,
        marketViewMode: navState.marketView,
        setMarketViewMode,
        isCampusDropdownOpen: navState.campusDropdown,
        setIsCampusDropdownOpen,
        isOrdersDrawerOpen: navState.ordersDrawer,
        setIsOrdersDrawerOpen,
        isCreateBagModalOpen: navState.createBagModal,
        setIsCreateBagModalOpen,
        consumerProfileTab: navState.consumerProfileTab,
        setConsumerProfileTab,
        merchantTab: navState.merchantTab,
        setMerchantTab,
        simulatedTime,
        setSimulatedTime,
        isPlayingSimulation,
        setIsPlayingSimulation,
        // Consumers
        currentConsumer,
        loginConsumer,
        isConsumerProfileOpen: navState.consumerProfile,
        setIsConsumerProfileOpen,
        consumerOrders,
        // Merchants
        currentMerchant,
        isMerchantLoggedIn,
        loginMerchant,
        logoutMerchant,
        isMerchantLoginModalOpen: navState.merchantLogin,
        setIsMerchantLoginModalOpen,
        merchantOrders,
        merchantPendingPickups,
        merchantCollectedOrders,
        merchantBags,
        // Marketplace Data
        bags,
        filteredBags,
        campusBags,
        orders,
        selectedBagForOrder,
        setSelectedBagForOrder,
        activePickupPass,
        setActivePickupPass,
        notification,
        showToast,
        dismissToast,
        reserveBag,
        verifyOrder,
        addMerchantBag,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        filterDietary,
        setFilterDietary,
        marketModeFilter,
        setMarketModeFilter,
        esgMetrics
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
