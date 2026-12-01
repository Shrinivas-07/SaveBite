/**
 * Dynamic Pricing Engine for SaveBite
 * Implements exponential & time-decay markdown curves for perishable surplus food.
 */

// Converts "HH:MM" (24h) to minutes from midnight
export function timeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + (minutes || 0);
}

// Converts minutes from midnight to "HH:MM AM/PM"
export function minutesToDisplayTime(minutes) {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = Math.floor(minutes % 60);
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
}

/**
 * Calculates current price, discount percentage, stage, and next drop for a given bag
 * based on current simulated time string (e.g. "21:35")
 */
export function calculateDynamicPrice(bag, simulatedTime = '21:30') {
  const currentMinutes = timeToMinutes(simulatedTime);
  const schedule = bag.pricingSchedule || [];

  if (!schedule || schedule.length === 0) {
    return {
      currentPrice: bag.currentPrice || bag.floorPrice,
      discountPercent: Math.round(((bag.originalPrice - bag.currentPrice) / bag.originalPrice) * 100),
      stageLabel: 'Standard Surplus Markdown',
      nextDrop: null,
      progressToNext: 100,
      isFloorPrice: true
    };
  }

  // Find which interval currentMinutes falls into
  let activeTier = schedule[0];
  let nextTier = null;

  for (let i = 0; i < schedule.length; i++) {
    const tierMinutes = timeToMinutes(schedule[i].time);
    if (currentMinutes >= tierMinutes) {
      activeTier = schedule[i];
      nextTier = schedule[i + 1] || null;
    } else {
      if (!nextTier) {
        nextTier = schedule[i];
      }
      break;
    }
  }

  // If time is before the very first tier
  const firstTierMinutes = timeToMinutes(schedule[0].time);
  if (currentMinutes < firstTierMinutes) {
    activeTier = schedule[0];
    nextTier = schedule[0];
  }

  const currentPrice = activeTier.price;
  const discountPercent = Math.round(((bag.originalPrice - currentPrice) / bag.originalPrice) * 100);

  let nextDropInfo = null;
  let progressToNext = 0;

  if (nextTier && nextTier !== activeTier) {
    const currentTierMinutes = timeToMinutes(activeTier.time);
    const nextTierMinutes = timeToMinutes(nextTier.time);
    const totalIntervalMinutes = Math.max(1, nextTierMinutes - currentTierMinutes);
    const elapsedMinutes = Math.max(0, currentMinutes - currentTierMinutes);
    
    progressToNext = Math.min(100, Math.round((elapsedMinutes / totalIntervalMinutes) * 100));

    const minutesRemaining = Math.max(0, nextTierMinutes - currentMinutes);

    nextDropInfo = {
      targetPrice: nextTier.price,
      targetDiscount: nextTier.discountPercent,
      targetTimeFormatted: minutesToDisplayTime(nextTierMinutes),
      minutesRemaining,
      potentialSaving: currentPrice - nextTier.price
    };
  }

  return {
    currentPrice,
    discountPercent,
    stageLabel: activeTier.label,
    isFloorPrice: !nextTier || nextTier === activeTier,
    nextDrop: nextDropInfo,
    progressToNext
  };
}

/**
 * Format currency in Indian Rupees
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

