import express from 'express';
import { 
  CAMPUSES, 
  DEMO_CONSUMERS, 
  DEMO_MERCHANTS, 
  INITIAL_BAGS, 
  INITIAL_ORDERS, 
  GRANT_METRICS 
} from '../data/mockData.js';
import { calculateDynamicPrice } from '../utils/pricingEngine.js';
import { aggregateEsgMetrics } from '../utils/esgCalculator.js';

const router = express.Router();

// In-Memory Database Store (Initialized with mock data)
let products = [...INITIAL_BAGS];
let orders = [...INITIAL_ORDERS];
let consumers = [...DEMO_CONSUMERS];
let merchants = [...DEMO_MERCHANTS];

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'SaveBite 24/7 Expiry & Surplus API',
    version: '1.0.0'
  });
});

// Campuses
router.get('/campuses', (req, res) => {
  res.json({ success: true, data: CAMPUSES });
});

// Consumers (5 Demo Profiles)
router.get('/consumers', (req, res) => {
  res.json({ success: true, data: consumers });
});

router.get('/consumers/:id', (req, res) => {
  const consumer = consumers.find(c => c.id === req.params.id);
  if (!consumer) {
    return res.status(404).json({ success: false, message: 'Consumer not found' });
  }
  res.json({ success: true, data: consumer });
});

// Merchants (5 Demo Businesses)
router.get('/merchants', (req, res) => {
  res.json({ success: true, data: merchants });
});

router.get('/merchants/:id', (req, res) => {
  const merchant = merchants.find(m => m.id === req.params.id);
  if (!merchant) {
    return res.status(404).json({ success: false, message: 'Merchant not found' });
  }
  res.json({ success: true, data: merchant });
});

// Products / Bags (24/7 Expiry Groceries & Night Deals)
router.get('/products', (req, res) => {
  const { campusId, type, category, search, time = '21:30' } = req.query;

  let result = [...products];

  if (campusId) {
    result = result.filter(p => p.campusId === campusId);
  }

  if (type && type !== 'ALL') {
    result = result.filter(p => p.listingType === type);
  }

  if (category && category !== 'All') {
    result = result.filter(p => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.merchantName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Calculate dynamic price dynamically based on queried time
  const productsWithPrices = result.map(p => {
    const priceInfo = calculateDynamicPrice(p, time);
    return {
      ...p,
      calculatedPricing: priceInfo
    };
  });

  res.json({ success: true, count: productsWithPrices.length, data: productsWithPrices });
});

// Create new product / surprise bag
router.post('/products', (req, res) => {
  const {
    merchantId,
    campusId,
    title,
    category,
    listingType,
    dietary,
    mfgDate,
    expiryDate,
    image,
    originalPrice,
    floorPrice,
    quantityAvailable,
    description,
    pickupWindow,
    itemsExpected
  } = req.body;

  if (!title || !originalPrice || !floorPrice) {
    return res.status(400).json({ success: false, message: 'Missing required product fields' });
  }

  const merchant = merchants.find(m => m.id === merchantId) || merchants[0];
  const resolvedCampusId = campusId || merchant.campusId;
  const campus = CAMPUSES.find(c => c.id === resolvedCampusId) || CAMPUSES[0];
  const origP = Number(originalPrice);
  const floorP = Number(floorPrice);
  const qty = Number(quantityAvailable || 3);

  const newProduct = {
    id: `bag-${Date.now()}`,
    merchantId: merchant.id,
    campusId: resolvedCampusId,
    merchantName: merchant.name,
    merchantType: merchant.type,
    merchantAddress: merchant.address,
    distance: '0.3 km',
    coordinates: [campus.coordinates[0] + 0.002, campus.coordinates[1] + 0.002],
    rating: merchant.rating || 4.8,
    reviewsCount: merchant.reviewsCount || 1,
    title,
    category: category || 'Packaged Groceries',
    listingType: listingType || '24_7_EXPIRY_GROCERY',
    dietary: dietary || 'Pure Veg',
    mfgDate: mfgDate || '24 Oct 2026',
    expiryDate: expiryDate || '30 Oct 2026',
    daysUntilExpiry: listingType === 'NIGHT_SURPLUS_BAG' ? 1 : 3,
    expiryHighlight: listingType === 'NIGHT_SURPLUS_BAG' ? 'Daily Fresh Bake • 24h Window' : `Best Before ${expiryDate}`,
    expirySeverity: listingType === 'NIGHT_SURPLUS_BAG' ? 'critical' : 'medium',
    description: description || 'Verified near-expiry surplus food/grocery.',
    image: image || 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
    originalPrice: origP,
    floorPrice: floorP,
    currentPrice: Math.round(origP * 0.5),
    quantityAvailable: qty,
    totalBagsToday: qty,
    pickupWindow: pickupWindow || (listingType === 'NIGHT_SURPLUS_BAG' ? '9:30 PM – 10:30 PM' : 'Open 24/7 for Pickup'),
    status: 'ACTIVE',
    itemsExpected: itemsExpected || [{ name: title, qty: '1 unit', exp: expiryDate }],
    co2OffsetKg: 2.2,
    foodWeightKg: 0.9,
    pricingSchedule: [
      { time: '10:00', price: Math.round(origP * 0.5), discountPercent: 50, label: 'Initial Listing' },
      { time: '16:00', price: Math.round(origP * 0.38), discountPercent: 62, label: 'Mid Markdown' },
      { time: '20:30', price: Math.round(origP * 0.30), discountPercent: 70, label: 'Surplus Rush' },
      { time: '22:00', price: floorP, discountPercent: Math.round(((origP - floorP) / origP) * 100), label: 'Closing Floor' }
    ]
  };

  products.unshift(newProduct);

  res.status(201).json({ success: true, message: 'Product listed successfully', data: newProduct });
});

// Orders
router.get('/orders', (req, res) => {
  const { consumerId, merchantId } = req.query;

  let result = [...orders];

  if (consumerId) {
    result = result.filter(o => o.consumerId === consumerId);
  }

  if (merchantId) {
    result = result.filter(o => o.merchantId === merchantId);
  }

  res.json({ success: true, count: result.length, data: result });
});

// Create / Reserve Order
router.post('/orders', (req, res) => {
  const {
    productId,
    consumerId,
    paymentMode = 'UPI (Google Pay)',
    simulatedTime = '21:30'
  } = req.body;

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  if (product.quantityAvailable <= 0) {
    return res.status(400).json({ success: false, message: 'Item is sold out' });
  }

  const consumer = consumers.find(c => c.id === consumerId) || consumers[0];
  const priceInfo = calculateDynamicPrice(product, simulatedTime);
  const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
  const pin = Math.floor(1000 + Math.random() * 9000).toString();
  const savedAmount = product.originalPrice - priceInfo.currentPrice;

  // Format items list
  const itemsFormatted = (product.itemsExpected || []).map(i => {
    if (typeof i === 'string') return i;
    return `${i.qty || '1x'} ${i.name} (Exp: ${i.exp || product.expiryDate})`;
  });

  const newOrder = {
    id: orderId,
    consumerId: consumer.id,
    consumerName: `${consumer.name} (${consumer.studentId})`,
    consumerEmail: consumer.email,
    merchantId: product.merchantId,
    merchantName: product.merchantName,
    campusId: product.campusId,
    bagId: product.id,
    bagTitle: product.title,
    listingType: product.listingType || '24_7_EXPIRY_GROCERY',
    expiryDate: product.expiryDate || 'Best Before 3 Days',
    mfgDate: product.mfgDate || 'Recent Batch',
    originalPrice: product.originalPrice,
    paidPrice: priceInfo.currentPrice,
    savedAmount: savedAmount,
    co2SavedKg: product.co2OffsetKg || 2.1,
    foodRescuedKg: product.foodWeightKg || 0.85,
    pin: pin,
    qrPayload: `SAVEBITE:${orderId}:${product.campusId}:PIN${pin}`,
    status: 'READY_FOR_PICKUP',
    pickupWindow: product.pickupWindow,
    orderedAt: simulatedTime,
    paymentMode: paymentMode,
    itemsList: itemsFormatted
  };

  // Decrement quantity
  product.quantityAvailable = Math.max(0, product.quantityAvailable - 1);

  // Update consumer cumulative stats
  consumer.totalSavedINR = (consumer.totalSavedINR || 0) + savedAmount;
  consumer.co2PreventedKg = parseFloat(((consumer.co2PreventedKg || 0) + (product.co2OffsetKg || 2.1)).toFixed(1));
  consumer.rescuedMealsCount = (consumer.rescuedMealsCount || 0) + 1;

  orders.unshift(newOrder);

  res.status(201).json({ success: true, message: 'Order reserved successfully', data: newOrder });
});

// Merchant Verify Order (by PIN or Order ID)
router.post('/orders/verify', (req, res) => {
  const { pinOrId, merchantId, simulatedTime = '21:30' } = req.body;

  if (!pinOrId) {
    return res.status(400).json({ success: false, message: 'PIN or Order ID required' });
  }

  const cleanInput = pinOrId.trim().toUpperCase();

  const order = orders.find(o => 
    (!merchantId || o.merchantId === merchantId) &&
    (o.pin === cleanInput ||
     o.id.toUpperCase() === cleanInput ||
     (o.qrPayload && o.qrPayload.toUpperCase().includes(cleanInput)))
  );

  if (!order) {
    return res.status(404).json({
      success: false,
      message: `No active order found for PIN/ID "${cleanInput}".`
    });
  }

  if (order.status === 'COLLECTED') {
    return res.status(400).json({
      success: false,
      message: `Order #${order.id} was already collected at ${order.collectedAt || 'earlier'}.`
    });
  }

  order.status = 'COLLECTED';
  order.collectedAt = simulatedTime;

  res.json({
    success: true,
    message: `Order #${order.id} verified and released to customer!`,
    data: order
  });
});

// ESG & Grant Metrics
router.get('/esg', (req, res) => {
  const metrics = aggregateEsgMetrics(orders, GRANT_METRICS);
  res.json({ success: true, data: metrics });
});

export default router;
