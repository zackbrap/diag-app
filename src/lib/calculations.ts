import type { ComplexityLevel, ComplexityMatrix, PhaseHours, PricingSettings } from '../types';

const complexityMultipliers: Record<ComplexityLevel, number> = {
  'muito simples': 0.7,
  simples: 0.9,
  intermediario: 1.15,
  complexo: 1.45,
  'muito complexo': 1.8,
};

export function getComplexityScore(matrix: ComplexityMatrix) {
  return Object.values(matrix).reduce((sum, value) => sum + value, 0);
}

export function getComplexityLevel(score: number): ComplexityLevel {
  if (score <= 12) return 'muito simples';
  if (score <= 20) return 'simples';
  if (score <= 27) return 'intermediario';
  if (score <= 34) return 'complexo';
  return 'muito complexo';
}

export function estimateHours(baseHours: PhaseHours, level: ComplexityLevel): PhaseHours {
  const multiplier = complexityMultipliers[level];
  return Object.fromEntries(
    Object.entries(baseHours).map(([key, value]) => [key, Math.ceil(value * multiplier)]),
  ) as PhaseHours;
}

export function getTotalHours(hours: PhaseHours) {
  return Object.values(hours).reduce((sum, value) => sum + value, 0);
}

export function calculatePrices(totalHours: number, settings: PricingSettings) {
  const directWork = totalHours * settings.hourlyRate;
  const fixedCosts =
    settings.aiCreditsCost +
    settings.domainCost +
    settings.hostingCost +
    settings.supabaseCost +
    settings.otherCosts;
  const subtotal = directWork + fixedCosts;
  const tax = subtotal * (settings.taxPercent / 100);
  const risk = subtotal * (settings.riskMarginPercent / 100);
  const profit = subtotal * (settings.profitMarginPercent / 100);
  const minimumPrice = subtotal + tax;
  const recommendedPrice = minimumPrice + risk + profit;
  const safePrice = recommendedPrice * (1 + settings.safetyReservePercent / 100);

  return {
    minimumPrice,
    recommendedPrice,
    safePrice,
    maintenanceBasic: settings.maintenanceBasicHours * settings.hourlyRate + settings.hostingCost + settings.supabaseCost,
    maintenanceStandard:
      settings.maintenanceStandardHours * settings.hourlyRate + settings.hostingCost + settings.supabaseCost + settings.aiCreditsCost,
    maintenancePremium:
      settings.maintenancePremiumHours * settings.hourlyRate +
      settings.hostingCost +
      settings.supabaseCost +
      settings.aiCreditsCost +
      settings.otherCosts,
  };
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
