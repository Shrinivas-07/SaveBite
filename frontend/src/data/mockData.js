export const CAMPUSES = [
  {
    id: 'shobhit-meerut',
    name: 'Shobhit University, Modipuram',
    city: 'Meerut, UP',
    coordinates: [29.0683, 77.7086],
    landmark: 'NH-58, Modipuram Bypass',
    activeBagsCount: 22,
    avgDiscount: '68%',
    description: 'Serving Shobhit University hostels, Modipuram town & Roorkee Road partner stores.'
  },
  {
    id: 'du-north',
    name: 'Delhi University (North Campus)',
    city: 'New Delhi',
    coordinates: [28.6904, 77.2074],
    landmark: 'Hudson Lane & Kamla Nagar',
    activeBagsCount: 28,
    avgDiscount: '70%',
    description: 'Serving SRCC, Hindu, Hansraj hostels, Hudson Lane cafes & Kamla Nagar bakeries.'
  },
  {
    id: 'du-south',
    name: 'Delhi University (South Campus)',
    city: 'New Delhi',
    coordinates: [28.5833, 77.1636],
    landmark: 'Satya Niketan & Benito Juarez Marg',
    activeBagsCount: 24,
    avgDiscount: '65%',
    description: 'Serving Venkateswara, ARSD, Motilal hostels & Satya Niketan cafe hub.'
  }
];

// ==========================================
// 5 PRELOADED DEMO CONSUMER PROFILES
// ==========================================
export const DEMO_CONSUMERS = [
  {
    id: 'user-01',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@shobhit.edu.in',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    studentId: 'SU-2023-CS041',
    program: 'B.Tech Computer Science (3rd Year)',
    hostelAddress: 'Room 204, Shastri Boys Hostel, Shobhit University, NH-58, Modipuram, Meerut',
    dietaryPreference: 'Pure Veg',
    totalSavedINR: 2480,
    co2PreventedKg: 14.6,
    rescuedMealsCount: 8,
    walletBalanceINR: 350,
    joinedDate: 'August 2025'
  },
  {
    id: 'user-02',
    name: 'Priya Patel',
    email: 'priya.patel@fms.du.ac.in',
    phone: '+91 98123 45678',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    campusId: 'du-north',
    campusName: 'Delhi University (North Campus)',
    studentId: 'DU-2024-MBA108',
    program: 'MBA, Faculty of Management Studies (DU)',
    hostelAddress: 'Flat 3B, Sunshine Apartments, Hudson Lane, GTB Nagar, Delhi',
    dietaryPreference: 'Vegetarian',
    totalSavedINR: 3890,
    co2PreventedKg: 21.2,
    rescuedMealsCount: 12,
    walletBalanceINR: 520,
    joinedDate: 'September 2025'
  },
  {
    id: 'user-03',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@shobhit.edu.in',
    phone: '+91 97654 32109',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    studentId: 'SU-2024-BT019',
    program: 'B.Sc / M.Sc Biotechnology (2nd Year)',
    hostelAddress: 'Room 112, Dayanand Hostel, Block C, Shobhit University, Meerut',
    dietaryPreference: 'Eggless / Veg',
    totalSavedINR: 1720,
    co2PreventedKg: 9.8,
    rescuedMealsCount: 5,
    walletBalanceINR: 180,
    joinedDate: 'October 2025'
  },
  {
    id: 'user-04',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@svc.du.ac.in',
    phone: '+91 99887 76655',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    campusId: 'du-south',
    campusName: 'Delhi University (South Campus)',
    studentId: 'DU-2023-ECO077',
    program: 'B.A. (Hons) Economics, Sri Venkateswara College',
    hostelAddress: '142 Satya Niketan, Opp. Benito Juarez Marg, New Delhi',
    dietaryPreference: 'Vegetarian',
    totalSavedINR: 4210,
    co2PreventedKg: 24.8,
    rescuedMealsCount: 14,
    walletBalanceINR: 410,
    joinedDate: 'July 2025'
  },
  {
    id: 'user-05',
    name: 'Vikram Singh',
    email: 'vikram.singh@shobhit.edu.in',
    phone: '+91 91234 56780',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    studentId: 'SU-2022-PHD004',
    program: 'Ph.D Research Scholar (Agriculture & Food Tech)',
    hostelAddress: 'Staff & Scholar Quarters Q-7, Shobhit University Campus, Meerut',
    dietaryPreference: 'Pure Veg',
    totalSavedINR: 2950,
    co2PreventedKg: 17.5,
    rescuedMealsCount: 9,
    walletBalanceINR: 260,
    joinedDate: 'May 2025'
  }
];

// ==========================================
// 5 PRELOADED DEMO BUSINESS / MERCHANT PROFILES
// ==========================================
export const DEMO_MERCHANTS = [
  {
    id: 'merch-01',
    name: "Shobhit Central Food Court & Baker's Corner",
    email: 'shobhit.bakery@savebite.in',
    phone: '+91 98970 11223',
    fssai: '1272400100084',
    type: 'Campus Food Court & Bakery',
    category: 'Bakery & Pastries',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    address: 'Campus Student Activity Center, Shobhit University, NH-58, Meerut',
    operatingHours: '8:00 AM – 10:30 PM (24/7 Expiry & Night Clearance)',
    rating: 4.8,
    reviewsCount: 142,
    avatar: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&auto=format&fit=crop&q=80',
    totalRevenueSalvagedINR: 48900,
    totalBagsRescued: 218,
    wasteDivertedKg: 185.3
  },
  {
    id: 'merch-02',
    name: 'Modipuram Sweets & Artisan Bakehouse',
    email: 'modipuram.sweets@savebite.in',
    phone: '+91 98371 44556',
    fssai: '1272300200051',
    type: 'Traditional Confectionery & Bakehouse',
    category: 'Artisan Breads & Dairy',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    address: 'Near Modipuram Flyover, Roorkee Road, Meerut',
    operatingHours: '9:00 AM – 10:45 PM',
    rating: 4.7,
    reviewsCount: 98,
    avatar: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=150&auto=format&fit=crop&q=80',
    totalRevenueSalvagedINR: 62400,
    totalBagsRescued: 284,
    wasteDivertedKg: 241.4
  },
  {
    id: 'merch-03',
    name: 'QuickBlink Dark Store #04 (Modipuram)',
    email: 'quickblink.modipuram@savebite.in',
    phone: '+91 98100 88990',
    fssai: '1272400500119',
    type: '10-Min Quick-Commerce Dark Store Hub',
    category: 'Packaged Groceries & FMCG',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    address: 'Warehouse Hub 4, Pallavpuram Ph-1, Modipuram Bypass, Meerut',
    operatingHours: '24/7 Dynamic Expiry Liquidation',
    rating: 4.9,
    reviewsCount: 312,
    avatar: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=150&auto=format&fit=crop&q=80',
    totalRevenueSalvagedINR: 112500,
    totalBagsRescued: 530,
    wasteDivertedKg: 450.5
  },
  {
    id: 'merch-04',
    name: 'Highway Cafe & Deli Lounge (NH-58)',
    email: 'highway.cafe@savebite.in',
    phone: '+91 98972 66778',
    fssai: '1272200400032',
    type: 'Continental Bistro & Express Deli',
    category: 'Cafe Meals & Gourmet Wraps',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    address: 'Opposite Shobhit University Main Gate, NH-58, Modipuram',
    operatingHours: '10:00 AM – 11:00 PM',
    rating: 4.6,
    reviewsCount: 74,
    avatar: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=150&auto=format&fit=crop&q=80',
    totalRevenueSalvagedINR: 34200,
    totalBagsRescued: 165,
    wasteDivertedKg: 123.8
  },
  {
    id: 'merch-05',
    name: 'The Oven Heritage Patisserie',
    email: 'theoven.meerut@savebite.in',
    phone: '+91 98370 99881',
    fssai: '1272300700099',
    type: 'Artisan French Patisserie & Desserts',
    category: 'Fine Pastries & Cakes',
    campusId: 'shobhit-meerut',
    campusName: 'Shobhit University, Modipuram',
    address: 'Modipuram Chowk, Meerut',
    operatingHours: '10:00 AM – 10:15 PM',
    rating: 4.9,
    reviewsCount: 184,
    avatar: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=150&auto=format&fit=crop&q=80',
    totalRevenueSalvagedINR: 51800,
    totalBagsRescued: 232,
    wasteDivertedKg: 139.2
  }
];

// ==========================================
// 24/7 DYNAMIC EXPIRY GROCERIES & NIGHT SURPLUS
// ==========================================
export const INITIAL_BAGS = [
  // --- SHOBHIT UNIVERSITY, MODIPURAM (MEERUT) ---
  
  // 1. 24/7 Near-Expiry Grocery item from QuickBlink Dark Store
  {
    id: 'bag-su-03',
    merchantId: 'merch-03',
    campusId: 'shobhit-meerut',
    merchantName: 'QuickBlink Dark Store #04 (Modipuram)',
    merchantType: '10-Min Quick-Commerce Dark Store Hub',
    merchantAddress: 'Warehouse Hub 4, Pallavpuram Ph-1, Modipuram Bypass, Meerut',
    distance: '1.8 km',
    coordinates: [29.0621, 77.7135],
    rating: 4.9,
    reviewsCount: 312,
    title: 'Near-Expiry Dairy & Breakfast Essentials Combo',
    category: 'Packaged Groceries',
    listingType: '24_7_EXPIRY_GROCERY',
    dietary: 'Vegetarian',
    mfgDate: '18 Oct 2026',
    expiryDate: '30 Oct 2026',
    daysUntilExpiry: 3,
    expiryHighlight: 'Best Before 30 Oct (3 Days Left)',
    expirySeverity: 'medium', // 'critical' (<2d), 'medium' (3-5d), 'normal' (>5d)
    description: 'High-velocity dairy, breakfast drinks and gourmet snacks nearing expiration date. 100% sealed, temperature controlled & safe.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
    originalPrice: 480,
    floorPrice: 159,
    currentPrice: 179,
    quantityAvailable: 6,
    totalBagsToday: 12,
    pickupWindow: 'Anytime Today (Open 24/7 Pickup)',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Amul Taaza Homogenised Toned Milk (1 Litre)', qty: '1 unit', mfg: '16 Oct 2026', exp: '31 Oct 2026' },
      { name: 'Epigamia Greek Yogurt (Blueberry, 120g)', qty: '2 tubs', mfg: '18 Oct 2026', exp: '29 Oct 2026' },
      { name: 'Hershey’s Chocolate Flavoured Milk Shake (180ml)', qty: '1 pack', mfg: '10 Oct 2026', exp: '02 Nov 2026' },
      { name: 'Yoga Bar Multigrain Energy Bar (38g)', qty: '2 bars', mfg: '05 Oct 2026', exp: '05 Nov 2026' }
    ],
    co2OffsetKg: 3.2,
    foodWeightKg: 1.4,
    pricingSchedule: [
      { time: '10:00', price: 240, discountPercent: 50, label: 'Morning Near-Expiry Drop' },
      { time: '14:00', price: 210, discountPercent: 56, label: 'Mid-Day Clearance Cut' },
      { time: '18:00', price: 179, discountPercent: 63, label: 'Evening Liquidation' },
      { time: '21:30', price: 159, discountPercent: 67, label: 'Final Clearance Floor' }
    ]
  },

  // 2. Night Deal from Shobhit Central Mess & Bakery
  {
    id: 'bag-su-01',
    merchantId: 'merch-01',
    campusId: 'shobhit-meerut',
    merchantName: "Shobhit Central Food Court & Baker's Corner",
    merchantType: 'Campus Food Court & Bakery',
    merchantAddress: 'Campus Student Activity Center, Shobhit University, NH-58',
    distance: '0.2 km (Inside Campus)',
    coordinates: [29.0688, 77.7090],
    rating: 4.8,
    reviewsCount: 142,
    title: 'Gourmet Pastry & Savory Evening Surprise Bag',
    category: 'Bakery & Pastries',
    listingType: 'NIGHT_SURPLUS_BAG',
    dietary: 'Pure Veg',
    mfgDate: 'Today (Baked 2:00 PM)',
    expiryDate: 'Tomorrow (Consume within 24h)',
    daysUntilExpiry: 1,
    expiryHighlight: 'Daily Fresh Bake • Consume within 24 Hours',
    expirySeverity: 'critical',
    description: 'Surplus of butter croissants, Belgian chocolate truffle pastries, stuffed veg herb patties, and garlic bread sticks freshly baked today.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    originalPrice: 450,
    floorPrice: 120,
    currentPrice: 149,
    quantityAvailable: 4,
    totalBagsToday: 8,
    pickupWindow: '9:15 PM – 10:15 PM',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Dark Chocolate Truffle Pastry Slices', qty: '2 pcs', mfg: 'Today 2:00 PM', exp: 'Tomorrow 2:00 PM' },
      { name: 'Stuffed Masala Veg Herb Puff Patties', qty: '2 pcs', mfg: 'Today 3:30 PM', exp: 'Tomorrow morning' },
      { name: 'Butter Garlic Bread Loaf with Oregano Dip', qty: '1 loaf', mfg: 'Today 1:00 PM', exp: 'Tomorrow evening' }
    ],
    co2OffsetKg: 2.1,
    foodWeightKg: 0.85,
    pricingSchedule: [
      { time: '20:00', price: 225, discountPercent: 50, label: 'Early Evening' },
      { time: '21:00', price: 175, discountPercent: 61, label: 'Night Markdown' },
      { time: '21:30', price: 149, discountPercent: 67, label: 'Flash Price Drop' },
      { time: '22:00', price: 120, discountPercent: 73, label: 'Closing Steal' }
    ]
  },

  // 3. 24/7 Expiry Bread & Muffin Box from Modipuram Sweets
  {
    id: 'bag-su-02',
    merchantId: 'merch-02',
    campusId: 'shobhit-meerut',
    merchantName: 'Modipuram Sweets & Artisan Bakehouse',
    merchantType: 'Traditional Confectionery & Bakehouse',
    merchantAddress: 'Near Modipuram Flyover, Roorkee Road, Meerut',
    distance: '1.1 km',
    coordinates: [29.0712, 77.7042],
    rating: 4.7,
    reviewsCount: 98,
    title: 'Artisan Whole Wheat Sourdough & Muffin Box',
    category: 'Artisan Breads',
    listingType: '24_7_EXPIRY_GROCERY',
    dietary: 'Eggless / Veg',
    mfgDate: '24 Oct 2026',
    expiryDate: '29 Oct 2026',
    daysUntilExpiry: 2,
    expiryHighlight: 'Best Before 29 Oct (2 Days Left)',
    expirySeverity: 'critical',
    description: 'Whole wheat artisan sourdough loaf, blueberry streusel muffins, and herb focaccia rolls. High fiber, eggless, perfect for hostel pantry.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
    originalPrice: 550,
    floorPrice: 160,
    currentPrice: 179,
    quantityAvailable: 3,
    totalBagsToday: 6,
    pickupWindow: 'Available All Day until 10:30 PM',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Artisan Whole Wheat Multigrain Boule', qty: '1 unit (400g)', mfg: '24 Oct 2026', exp: '29 Oct 2026' },
      { name: 'Eggless Blueberry Streusel Muffins', qty: '3 pcs', mfg: '25 Oct 2026', exp: '29 Oct 2026' },
      { name: 'Rosemary & Sea Salt Focaccia Herb Rolls', qty: '2 pcs', mfg: '24 Oct 2026', exp: '28 Oct 2026' }
    ],
    co2OffsetKg: 2.4,
    foodWeightKg: 1.0,
    pricingSchedule: [
      { time: '12:00', price: 275, discountPercent: 50, label: 'Afternoon Markdown' },
      { time: '17:00', price: 219, discountPercent: 60, label: 'Tea-Time Deal' },
      { time: '20:30', price: 179, discountPercent: 67, label: 'Surplus Rush' },
      { time: '22:00', price: 160, discountPercent: 71, label: 'Last Call' }
    ]
  },

  // 4. Night Deal from Highway Cafe
  {
    id: 'bag-su-04',
    merchantId: 'merch-04',
    campusId: 'shobhit-meerut',
    merchantName: 'Highway Cafe & Deli Lounge (NH-58)',
    merchantType: 'Continental Bistro & Express Deli',
    merchantAddress: 'Opposite Shobhit University Main Gate, NH-58, Modipuram',
    distance: '0.4 km',
    coordinates: [29.0665, 77.7072],
    rating: 4.6,
    reviewsCount: 74,
    title: 'Gourmet Grilled Paneer Sub & Pasta Salad Bag',
    category: 'Cafe Meals',
    listingType: 'NIGHT_SURPLUS_BAG',
    dietary: 'Veg / Paneer',
    mfgDate: 'Today (Prepared 5:00 PM)',
    expiryDate: 'Tonight 11:30 PM (Fresh Shift Run)',
    daysUntilExpiry: 1,
    expiryHighlight: 'Fresh Kitchen Shift Surplus • Consume Tonight',
    expirySeverity: 'critical',
    description: 'Chef-prepared peri-peri paneer sub sandwiches, cold fusilli garden salad cup, and chilled mint coolers from the evening cafe shift.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    originalPrice: 490,
    floorPrice: 140,
    currentPrice: 159,
    quantityAvailable: 3,
    totalBagsToday: 5,
    pickupWindow: '9:45 PM – 10:45 PM',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Peri-Peri Grilled Paneer Footlong Sub (Halved)', qty: '1 unit', mfg: 'Today 5:00 PM', exp: 'Tonight' },
      { name: 'Italian Herb Cold Pasta & Sweet Corn Salad Cup', qty: '1 cup (250g)', mfg: 'Today 5:30 PM', exp: 'Tonight' },
      { name: 'Fresh Mint Mojito Cold Pressed Cooler', qty: '1 bottle (300ml)', mfg: 'Today 4:00 PM', exp: 'Tonight' }
    ],
    co2OffsetKg: 2.0,
    foodWeightKg: 0.75,
    pricingSchedule: [
      { time: '20:00', price: 245, discountPercent: 50, label: 'Cafe Shift End' },
      { time: '21:15', price: 190, discountPercent: 61, label: 'Late Night Drop' },
      { time: '21:45', price: 159, discountPercent: 68, label: 'Hostel Rush' },
      { time: '22:15', price: 140, discountPercent: 71, label: 'Doorstep Floor' }
    ]
  },

  // 5. 24/7 Expiry Pastries from The Oven Patisserie
  {
    id: 'bag-su-05',
    merchantId: 'merch-05',
    campusId: 'shobhit-meerut',
    merchantName: 'The Oven Heritage Patisserie',
    merchantType: 'Artisan French Patisserie & Desserts',
    merchantAddress: 'Modipuram Chowk, Meerut',
    distance: '1.4 km',
    coordinates: [29.0735, 77.7011],
    rating: 4.9,
    reviewsCount: 184,
    title: 'Luxury Cake Slice & French Macaron Box',
    category: 'Fine Pastries',
    listingType: '24_7_EXPIRY_GROCERY',
    dietary: 'Eggless / Pure Veg',
    mfgDate: '25 Oct 2026',
    expiryDate: '28 Oct 2026',
    daysUntilExpiry: 1,
    expiryHighlight: 'Best Before 28 Oct (Tomorrow!)',
    expirySeverity: 'critical',
    description: 'Display case gourmet desserts reaching display expiry: Belgian dark chocolate mousse slice, red velvet cake, and assorted French macarons.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    originalPrice: 600,
    floorPrice: 175,
    currentPrice: 189,
    quantityAvailable: 2,
    totalBagsToday: 4,
    pickupWindow: 'Open All Day until 10:15 PM',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Belgian Dark Chocolate Mousse Slice', qty: '1 slice', mfg: '25 Oct 2026', exp: '28 Oct 2026' },
      { name: 'Velvet Dream Cream Cheese Cake Slice', qty: '1 slice', mfg: '25 Oct 2026', exp: '28 Oct 2026' },
      { name: 'Assorted French Macarons (Pistachio & Berry)', qty: '3 pcs', mfg: '24 Oct 2026', exp: '29 Oct 2026' }
    ],
    co2OffsetKg: 1.8,
    foodWeightKg: 0.6,
    pricingSchedule: [
      { time: '11:00', price: 300, discountPercent: 50, label: 'Display Rotation' },
      { time: '16:00', price: 235, discountPercent: 61, label: 'Afternoon Tea Drop' },
      { time: '20:30', price: 189, discountPercent: 68, label: 'Sweet Tooth Rush' },
      { time: '21:45', price: 175, discountPercent: 71, label: 'Final Call' }
    ]
  },

  // 6. 24/7 Expiry Organic Juices & Granola from QuickBlink
  {
    id: 'bag-su-06',
    merchantId: 'merch-03',
    campusId: 'shobhit-meerut',
    merchantName: 'QuickBlink Dark Store #04 (Modipuram)',
    merchantType: '10-Min Quick-Commerce Dark Store Hub',
    merchantAddress: 'Warehouse Hub 4, Pallavpuram Ph-1, Modipuram Bypass, Meerut',
    distance: '1.8 km',
    coordinates: [29.0621, 77.7135],
    rating: 4.9,
    reviewsCount: 312,
    title: 'Sealed Juice & Imported Snack Clearance Box',
    category: 'Packaged Groceries',
    listingType: '24_7_EXPIRY_GROCERY',
    dietary: 'Vegetarian',
    mfgDate: '10 Sep 2026',
    expiryDate: '04 Nov 2026',
    daysUntilExpiry: 8,
    expiryHighlight: 'Best Before 04 Nov (8 Days Remaining)',
    expirySeverity: 'normal',
    description: 'Factory-sealed imported cold pressed juices, roasted almond energy packs, and salsa dips with 1 week to Best Before date.',
    image: 'https://images.unsplash.com/photo-1622484216774-7e793910c2c1?w=600&auto=format&fit=crop&q=80',
    originalPrice: 620,
    floorPrice: 199,
    currentPrice: 220,
    quantityAvailable: 5,
    totalBagsToday: 8,
    pickupWindow: 'Open 24/7 for Pickup',
    status: 'ACTIVE',
    itemsExpected: [
      { name: 'Raw Pressery Cold Pressed Guava Juice (1 Litre)', qty: '1 bottle', mfg: '12 Sep 2026', exp: '04 Nov 2026' },
      { name: 'Tong Garden Salted Roasted Almonds (140g)', qty: '1 pack', mfg: '01 Aug 2026', exp: '06 Nov 2026' },
      { name: 'Cornitos Nacho Crisps with Chunky Salsa Dip', qty: '1 combo', mfg: '15 Aug 2026', exp: '08 Nov 2026' }
    ],
    co2OffsetKg: 2.9,
    foodWeightKg: 1.2,
    pricingSchedule: [
      { time: '09:00', price: 310, discountPercent: 50, label: 'Morning Flash' },
      { time: '15:00', price: 260, discountPercent: 58, label: 'Afternoon Cut' },
      { time: '19:00', price: 220, discountPercent: 65, label: 'Evening Markdown' },
      { time: '22:00', price: 199, discountPercent: 68, label: 'Floor Clearance' }
    ]
  }
];

// ==========================================
// INITIAL ORDERS HISTORY (Scoped with Consumer & Merchant IDs)
// ==========================================
export const INITIAL_ORDERS = [
  {
    id: 'ORD-7819',
    consumerId: 'user-01', // Aarav Sharma
    consumerName: 'Aarav Sharma (SU-2023-CS041)',
    consumerEmail: 'aarav.sharma@shobhit.edu.in',
    merchantId: 'merch-01', // Shobhit Central Food Court
    merchantName: "Shobhit Central Food Court & Baker's Corner",
    campusId: 'shobhit-meerut',
    bagId: 'bag-su-01',
    bagTitle: 'Gourmet Pastry & Savory Evening Surprise Bag',
    listingType: 'NIGHT_SURPLUS_BAG',
    expiryDate: 'Tomorrow (24h shelf-life)',
    mfgDate: 'Today 2:00 PM',
    originalPrice: 450,
    paidPrice: 149,
    savedAmount: 301,
    co2SavedKg: 2.1,
    foodRescuedKg: 0.85,
    pin: '8421',
    qrPayload: 'SAVEBITE:ORD-7819:SHOBHIT:PIN8421',
    status: 'READY_FOR_PICKUP',
    pickupWindow: '9:15 PM – 10:15 PM',
    orderedAt: '9:08 PM',
    paymentMode: 'UPI (Google Pay)',
    itemsList: [
      '2x Dark Chocolate Truffle Pastry Slices (Exp: 24h)',
      '2x Stuffed Masala Veg Herb Puff Patties (Exp: 24h)',
      '1x Butter Garlic Bread Loaf (Exp: 24h)'
    ]
  },
  {
    id: 'ORD-6240',
    consumerId: 'user-01', // Aarav Sharma
    consumerName: 'Aarav Sharma (SU-2023-CS041)',
    consumerEmail: 'aarav.sharma@shobhit.edu.in',
    merchantId: 'merch-03', // QuickBlink Dark Store
    merchantName: 'QuickBlink Dark Store #04 (Modipuram)',
    campusId: 'shobhit-meerut',
    bagId: 'bag-su-03',
    bagTitle: 'Near-Expiry Dairy & Breakfast Essentials Combo',
    listingType: '24_7_EXPIRY_GROCERY',
    expiryDate: '30 Oct 2026',
    mfgDate: '18 Oct 2026',
    originalPrice: 480,
    paidPrice: 179,
    savedAmount: 301,
    co2SavedKg: 3.2,
    foodRescuedKg: 1.4,
    pin: '3902',
    qrPayload: 'SAVEBITE:ORD-6240:MODIPURAM:PIN3902',
    status: 'COLLECTED',
    pickupWindow: 'Open 24/7 Pickup',
    orderedAt: 'Yesterday 8:42 PM',
    collectedAt: 'Yesterday 9:18 PM',
    paymentMode: 'UPI (PhonePe)',
    itemsList: [
      'Amul Taaza Milk 1L (Exp: 31 Oct)',
      'Epigamia Greek Yogurt Blueberry 2x (Exp: 29 Oct)',
      'Yoga Bar Energy Bars 2x (Exp: 05 Nov)'
    ]
  },
  {
    id: 'ORD-5192',
    consumerId: 'user-03', // Rohan Mehta
    consumerName: 'Rohan Mehta (SU-2024-BT019)',
    consumerEmail: 'rohan.mehta@shobhit.edu.in',
    merchantId: 'merch-02', // Modipuram Sweets
    merchantName: 'Modipuram Sweets & Artisan Bakehouse',
    campusId: 'shobhit-meerut',
    bagId: 'bag-su-02',
    bagTitle: 'Artisan Whole Wheat Sourdough & Muffin Box',
    listingType: '24_7_EXPIRY_GROCERY',
    expiryDate: '29 Oct 2026',
    mfgDate: '24 Oct 2026',
    originalPrice: 550,
    paidPrice: 179,
    savedAmount: 371,
    co2SavedKg: 2.4,
    foodRescuedKg: 1.0,
    pin: '7721',
    qrPayload: 'SAVEBITE:ORD-5192:MODIPURAM:PIN7721',
    status: 'COLLECTED',
    pickupWindow: 'Today until 10:30 PM',
    orderedAt: 'Today 2:15 PM',
    collectedAt: 'Today 3:10 PM',
    paymentMode: 'UPI (Paytm)',
    itemsList: [
      '1x Whole Wheat Multigrain Loaf (Exp: 29 Oct)',
      '3x Blueberry Muffins (Exp: 29 Oct)'
    ]
  },
  {
    id: 'ORD-9034',
    consumerId: 'user-02', // Priya Patel
    consumerName: 'Priya Patel (DU-MBA108)',
    consumerEmail: 'priya.patel@fms.du.ac.in',
    merchantId: 'merch-01', // Shobhit Central
    merchantName: "Shobhit Central Food Court & Baker's Corner",
    campusId: 'shobhit-meerut',
    bagId: 'bag-su-01',
    bagTitle: 'Gourmet Pastry & Savory Evening Surprise Bag',
    listingType: 'NIGHT_SURPLUS_BAG',
    expiryDate: '24h Shelf-life',
    mfgDate: 'Yesterday',
    originalPrice: 450,
    paidPrice: 149,
    savedAmount: 301,
    co2SavedKg: 2.1,
    foodRescuedKg: 0.85,
    pin: '4419',
    qrPayload: 'SAVEBITE:ORD-9034:SHOBHIT:PIN4419',
    status: 'COLLECTED',
    pickupWindow: '9:15 PM – 10:15 PM',
    orderedAt: 'Yesterday 9:30 PM',
    collectedAt: 'Yesterday 9:55 PM',
    paymentMode: 'UPI (Google Pay)',
    itemsList: ['2x Chocolate Truffle Pastries', '2x Veg Patties']
  }
];

export const GRANT_METRICS = {
  totalFoodRescuedKg: 1420.5,
  totalCo2ePreventedKg: 3551.25,
  totalStudentSavingsINR: 489600,
  totalMerchantRevenueINR: 275400,
  partnerStoresOnboarded: 42,
  mealsRescuedCount: 1680,
  averageMealPriceINR: 164,
  universityGrantTargetGoal: 'Seed grant for IoT Cold-Lockers + Campus Micro-Hubs in West UP & Delhi NCR'
};
