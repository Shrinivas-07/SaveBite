import React, { createContext, useContext, useState, useEffect } from 'react';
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

export function AppProvider({ children }) {
  // Navigation & Campus state
  const [currentCampusId, setCurrentCampusId] = useState('shobhit-meerut');
  const [currentRole, setCurrentRole] = useState('student'); // 'student' | 'merchant' | 'grant'
  const [simulatedTime, setSimulatedTime] = useState('21:35');
  const [isPlayingSimulation, setIsPlayingSimulation] = useState(false);

  // Authentication State
  const [currentConsumer, setCurrentConsumer] = useState(DEMO_CONSUMERS[0]); // Aarav Sharma
  const [currentMerchant, setCurrentMerchant] = useState(DEMO_MERCHANTS[0]); // Shobhit Food Court
  const [isMerchantLoggedIn, setIsMerchantLoggedIn] = useState(true);

  // Modals visibility
  const [isConsumerProfileOpen, setIsConsumerProfileOpen] = useState(false);
  const [isConsumerLoginModalOpen, setIsConsumerLoginModalOpen] = useState(false);
  const [isMerchantLoginModalOpen, setIsMerchantLoginModalOpen] = useState(false);
  const [selectedBagForOrder, setSelectedBagForOrder] = useState(null);
  const [activePickupPass, setActivePickupPass] = useState(null);

  // Core Data State (Initialized with mock data, syncs with backend if online)
  const [bags, setBags] = useState(INITIAL_BAGS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [notification, setNotification] = useState(null);

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterDietary, setFilterDietary] = useState('All');
  const [marketModeFilter, setMarketModeFilter] = useState('ALL'); // 'ALL' | '24_7_EXPIRY_GROCERY' | 'NIGHT_SURPLUS_BAG'

  const currentCampus = CAMPUSES.find(c => c.id === currentCampusId) || CAMPUSES[0];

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

  // Toast notification helper
  const showToast = (title, message, type = 'success') => {
    setNotification({ title, message, type, id: Date.now() });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const dismissToast = () => setNotification(null);

  // Switch Consumer Profile
  const loginConsumer = (consumerId) => {
    const found = DEMO_CONSUMERS.find(c => c.id === consumerId);
    if (found) {
      setCurrentConsumer(found);
      setCurrentCampusId(found.campusId);
      showToast('Logged In Successfully', `Switched active profile to ${found.name} (${found.campusName.split(',')[0]})`, 'success');
      setIsConsumerLoginModalOpen(false);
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
      setIsMerchantLoginModalOpen(false);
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

    // Convert itemsExpected to clean string list if needed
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

    // Optimistically update stock & orders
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

    // Send to backend API asynchronously
    api.createOrder({
      productId: bag.id,
      consumerId: currentConsumer.id,
      paymentMode,
      simulatedTime
    }).catch(err => console.log('API sync notice:', err));

    // Show celebration confetti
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

    setActivePickupPass(newOrder);
    setSelectedBagForOrder(null);
    return newOrder;
  };

  // Verify and mark order collected (Merchant action)
  const verifyOrder = (verificationInput) => {
    const cleanInput = verificationInput.trim().toUpperCase();
    
    // Look up order matching PIN or ID and SCOPED to current logged-in merchant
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

    // Mark as collected
    setOrders(prevOrders =>
      prevOrders.map(o =>
        o.id === foundOrder.id
          ? { ...o, status: 'COLLECTED', collectedAt: simulatedTime }
          : o
      )
    );

    if (activePickupPass && activePickupPass.id === foundOrder.id) {
      setActivePickupPass(prev => ({ ...prev, status: 'COLLECTED', collectedAt: simulatedTime }));
    }

    // Notify backend API asynchronously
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
      mfgDate: bagData.mfgDate || '24 Oct 2026',
      expiryDate: bagData.expiryDate || '30 Oct 2026',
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

    // Send to backend API asynchronously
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

  // Scoped Orders for current logged in consumer
  const consumerOrders = orders.filter(o => o.consumerId === currentConsumer.id);

  // Scoped Orders for current logged in merchant
  const merchantOrders = orders.filter(o => o.merchantId === currentMerchant.id);
  const merchantPendingPickups = merchantOrders.filter(o => o.status === 'READY_FOR_PICKUP');
  const merchantCollectedOrders = merchantOrders.filter(o => o.status === 'COLLECTED');

  // Scoped Listings for current logged in merchant
  const merchantBags = bags.filter(b => b.merchantId === currentMerchant.id);

  const esgMetrics = aggregateEsgMetrics(orders, GRANT_METRICS);

  return (
    <AppContext.Provider
      value={{
        currentCampus,
        currentCampusId,
        setCurrentCampusId,
        currentRole,
        setCurrentRole,
        simulatedTime,
        setSimulatedTime,
        isPlayingSimulation,
        setIsPlayingSimulation,
        // Consumers
        currentConsumer,
        loginConsumer,
        isConsumerProfileOpen,
        setIsConsumerProfileOpen,
        isConsumerLoginModalOpen,
        setIsConsumerLoginModalOpen,
        consumerOrders,
        // Merchants
        currentMerchant,
        isMerchantLoggedIn,
        loginMerchant,
        logoutMerchant,
        isMerchantLoginModalOpen,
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
