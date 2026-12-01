/**
 * ESG & Environmental Impact Engine
 * Translates saved food into carbon avoidance, landfill divergence, and student financial metrics.
 * 
 * Standards Reference:
 * - UNEP Food Waste Index: ~2.5 kg CO2e emitted per 1 kg municipal organic food waste decaying in open landfills
 * - Water Footprint Network: ~750 - 900 Liters of embodied water saved per typical meal rescued
 */

export function calculateOrderImpact(savedAmountINR, foodWeightKg = 0.85) {
  const co2AvoidedKg = parseFloat((foodWeightKg * 2.5).toFixed(2));
  const waterSavedLiters = Math.round(foodWeightKg * 850);
  
  return {
    foodWeightKg,
    co2AvoidedKg,
    waterSavedLiters,
    moneySavedINR: savedAmountINR
  };
}

export function aggregateEsgMetrics(orders = [], initialGrantMetrics = {}) {
  const dynamicFoodKg = orders.reduce((acc, curr) => acc + (curr.foodRescuedKg || 0.85), 0);
  const dynamicCo2Kg = orders.reduce((acc, curr) => acc + (curr.co2SavedKg || 2.1), 0);
  const dynamicSavingsINR = orders.reduce((acc, curr) => acc + (curr.savedAmount || 0), 0);
  const dynamicMerchantRevINR = orders.reduce((acc, curr) => acc + Math.round((curr.paidPrice || 0) * 0.82), 0);

  const totalFoodRescued = parseFloat(((initialGrantMetrics.totalFoodRescuedKg || 0) + dynamicFoodKg).toFixed(1));
  const totalCo2e = parseFloat(((initialGrantMetrics.totalCo2ePreventedKg || 0) + dynamicCo2Kg).toFixed(1));
  const totalSavings = (initialGrantMetrics.totalStudentSavingsINR || 0) + dynamicSavingsINR;
  const totalMerchantRev = (initialGrantMetrics.totalMerchantRevenueINR || 0) + dynamicMerchantRevINR;
  const totalMeals = (initialGrantMetrics.mealsRescuedCount || 0) + orders.length;

  return {
    totalFoodRescuedKg: totalFoodRescued,
    totalCo2ePreventedKg: totalCo2e,
    totalStudentSavingsINR: totalSavings,
    totalMerchantRevenueINR: totalMerchantRev,
    mealsRescuedCount: totalMeals,
    waterSavedLiters: Math.round(totalFoodRescued * 850),
    carKmEquivalent: Math.round(totalCo2e * 4.2), // ~4.2 km in average passenger vehicle per kg CO2
    treesPlantedEquivalent: Math.round(totalCo2e / 21) // 1 mature tree absorbs ~21 kg CO2/year
  };
}

