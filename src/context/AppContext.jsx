import React, { createContext, useContext, useState, useEffect } from 'react';
import { CAMPUSES, INITIAL_BAGS, INITIAL_ORDERS, GRANT_METRICS } from '../data/mockData';
import { calculateDynamicPrice } from '../utils/pricingEngine';
import { aggregateEsgMetrics } from '../utils/esgCalculator';
import confetti from 'canvas-confetti';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentCampusId, setCurrentCampusId] = useState('shobhit-meerut');
  const [currentRole, setCurrentRole] = useState('student'); // 'student' | 'merchant' | 'grant'
  const [simulatedTime, setSimulatedTime] = useState('21:35');
  const [isPlayingSimulation, setIsPlayingSimulation] = useState(false);
  const [bags, setBags] = useState(INITIAL_BAGS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [selectedBagForOrder, setSelectedBagForOrder] = useState(null);
  const [activePickupPass, setActivePickupPass] = useState(null);
  const [notification, setNotification] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterDietary, setFilterDietary] = useState('All');

  const currentCampus = CAMPUSES.find(c => c.id === currentCampusId) || CAMPUSES[0];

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

  // Place Order / Reserve Bag
  const reserveBag = (bag, paymentMode = 'UPI (Google Pay)') => {
    if (bag.quantityAvailable <= 0) {
      showToast('Bag Sold Out', 'Sorry, another student just reserved the last bag!', 'error');
      return null;
    }

    const priceInfo = calculateDynamicPrice(bag, simulatedTime);
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    const savedAmount = bag.originalPrice - priceInfo.currentPrice;

    const newOrder = {
      id: orderId,
      bagId: bag.id,
      bagTitle: bag.title,
      merchantName: bag.merchantName,
      campusId: bag.campusId,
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
      studentName: 'Student (Self)',
      paymentMode: paymentMode
    };

    // Update Bags stock
    setBags(prevBags =>
      prevBags.map(b =>
        b.id === bag.id
          ? { ...b, quantityAvailable: Math.max(0, b.quantityAvailable - 1) }
          : b
      )
    );

    // Add Order
    setOrders(prevOrders => [newOrder, ...prevOrders]);

    // Show celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore
    }

    showToast(
      'Bag Rescued Successfully!',
      `You saved ₹${savedAmount} and prevented ${newOrder.co2SavedKg}kg CO₂e! Show your QR code at pickup.`,
      'success'
    );

    // Open Pickup pass
    setActivePickupPass(newOrder);
    setSelectedBagForOrder(null);
    return newOrder;
  };

  // Verify and mark order collected (Merchant action)
  const verifyOrder = (verificationInput) => {
    const cleanInput = verificationInput.trim().toUpperCase();
    
    // Look up order by 4-digit PIN or full Order ID or QR payload
    const foundOrder = orders.find(o => 
      o.pin === cleanInput ||
      o.id.toUpperCase() === cleanInput ||
      (o.qrPayload && o.qrPayload.toUpperCase().includes(cleanInput))
    );

    if (!foundOrder) {
      return { success: false, message: 'Invalid QR Code or 4-Digit PIN. Order not found.' };
    }

    if (foundOrder.status === 'COLLECTED') {
      return { success: false, message: `Bag already collected at ${foundOrder.collectedAt || 'earlier tonight'}.` };
    }

    // Mark as collected
    setOrders(prevOrders =>
      prevOrders.map(o =>
        o.id === foundOrder.id
          ? { ...o, status: 'COLLECTED', collectedAt: simulatedTime }
          : o
      )
    );

    // If active pickup pass is this order, update it
    if (activePickupPass && activePickupPass.id === foundOrder.id) {
      setActivePickupPass(prev => ({ ...prev, status: 'COLLECTED', collectedAt: simulatedTime }));
    }

    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.5 }
      });
    } catch (e) {}

    showToast('Order Verified!', `Hand over surprise bag for Order #${foundOrder.id}. ₹${Math.round(foundOrder.paidPrice * 0.82)} credited to merchant.`, 'success');

    return { success: true, order: foundOrder };
  };

  // Add new merchant bag (Merchant action)
  const addMerchantBag = (bagData) => {
    const newBagId = `bag-${Date.now()}`;
    const newBag = {
      id: newBagId,
      campusId: currentCampusId,
      merchantName: bagData.merchantName || 'Shobhit Campus Bakery Partner',
      merchantType: bagData.merchantType || 'Bakery & Cafe',
      merchantAddress: bagData.merchantAddress || `${currentCampus.name} Zone`,
      distance: '0.4 km',
      coordinates: [currentCampus.coordinates[0] + 0.002, currentCampus.coordinates[1] + 0.002],
      rating: 4.8,
      reviewsCount: 1,
      title: bagData.title,
      category: bagData.category || 'Bakery & Pastries',
      dietary: bagData.dietary || 'Pure Veg',
      description: bagData.description || 'Freshly made evening surplus surprise bag.',
      image: bagData.image || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
      originalPrice: Number(bagData.originalPrice),
      floorPrice: Number(bagData.floorPrice),
      currentPrice: Math.round(Number(bagData.originalPrice) * 0.5),
      quantityAvailable: Number(bagData.quantityAvailable || 3),
      totalBagsToday: Number(bagData.quantityAvailable || 3),
      pickupWindow: bagData.pickupWindow || '9:30 PM – 10:30 PM',
      status: 'ACTIVE',
      itemsExpected: bagData.itemsExpected || ['Daily fresh bake surprises'],
      co2OffsetKg: 2.2,
      foodWeightKg: 0.9,
      pricingSchedule: [
        { time: '20:00', price: Math.round(Number(bagData.originalPrice) * 0.5), discountPercent: 50, label: 'Evening Markdown' },
        { time: '21:00', price: Math.round(Number(bagData.originalPrice) * 0.38), discountPercent: 62, label: 'Mid-Night Drop' },
        { time: '21:30', price: Math.round(Number(bagData.originalPrice) * 0.30), discountPercent: 70, label: 'Surplus Rush' },
        { time: '22:00', price: Number(bagData.floorPrice), discountPercent: Math.round(((Number(bagData.originalPrice) - Number(bagData.floorPrice))/Number(bagData.originalPrice))*100), label: 'Closing Floor' }
      ]
    };

    setBags(prev => [newBag, ...prev]);
    showToast('Surplus Bag Listed!', `"${newBag.title}" is now live on the student marketplace.`, 'success');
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

    return matchesSearch && matchesCategory && matchesDietary;
  });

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
        reserveBag,
        verifyOrder,
        addMerchantBag,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        filterDietary,
        setFilterDietary,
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
