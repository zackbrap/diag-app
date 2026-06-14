import type { ComplexityMatrix, DiagnosticAnswers, PhaseHours, PricingSettings } from '../types';

export const defaultComplexityMatrix: ComplexityMatrix = {
  clientClarity: 3,
  featureCount: 3,
  usersPermissions: 2,
  dataDatabase: 3,
  integrations: 2,
  visualDemand: 3,
  legalLgpdRisk: 2,
};

export const defaultDiagnosticAnswers: DiagnosticAnswers = {
  problem: '',
  currentProcess: '',
  users: '',
  features: '',
  data: '',
  appearance: '',
  integrations: '',
  deliveryMaintenance: '',
};

export const defaultPhaseHours: PhaseHours = {
  diagnosis: 4,
  prototype: 8,
  validation: 4,
  developmentV1: 40,
  tests: 8,
  tutorials: 3,
  deployment: 3,
  technicalWarranty30Days: 6,
};

export const defaultPricingSettings: PricingSettings = {
  hourlyRate: 120,
  taxPercent: 8,
  riskMarginPercent: 15,
  profitMarginPercent: 25,
  safetyReservePercent: 15,
  aiCreditsCost: 80,
  domainCost: 50,
  hostingCost: 120,
  supabaseCost: 120,
  otherCosts: 0,
  maintenanceBasicHours: 3,
  maintenanceStandardHours: 6,
  maintenancePremiumHours: 10,
};

export const phaseLabels = {
  diagnosis: 'Diagnostico',
  prototype: 'Prototipo',
  validation: 'Validacao',
  developmentV1: 'Desenvolvimento da versao 1',
  tests: 'Testes',
  tutorials: 'Tutoriais',
  deployment: 'Implantacao',
  technicalWarranty30Days: 'Garantia tecnica de 30 dias',
};

export const complexityLabels = {
  clientClarity: 'Clareza do cliente',
  featureCount: 'Quantidade de funcionalidades',
  usersPermissions: 'Usuarios e permissoes',
  dataDatabase: 'Dados e banco',
  integrations: 'Integracoes',
  visualDemand: 'Exigencia visual',
  legalLgpdRisk: 'Risco juridico/LGPD',
};
