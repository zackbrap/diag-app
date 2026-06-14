export type ComplexityScore = 1 | 2 | 3 | 4 | 5;

export type ComplexityKey =
  | 'clientClarity'
  | 'featureCount'
  | 'usersPermissions'
  | 'dataDatabase'
  | 'integrations'
  | 'visualDemand'
  | 'legalLgpdRisk';

export type ComplexityMatrix = Record<ComplexityKey, ComplexityScore>;

export type ComplexityLevel =
  | 'muito simples'
  | 'simples'
  | 'intermediario'
  | 'complexo'
  | 'muito complexo';

export type PhaseKey =
  | 'diagnosis'
  | 'prototype'
  | 'validation'
  | 'developmentV1'
  | 'tests'
  | 'tutorials'
  | 'deployment'
  | 'technicalWarranty30Days';

export type PhaseHours = Record<PhaseKey, number>;

export type PricingSettings = {
  hourlyRate: number;
  taxPercent: number;
  riskMarginPercent: number;
  profitMarginPercent: number;
  safetyReservePercent: number;
  aiCreditsCost: number;
  domainCost: number;
  hostingCost: number;
  supabaseCost: number;
  otherCosts: number;
  maintenanceBasicHours: number;
  maintenanceStandardHours: number;
  maintenancePremiumHours: number;
};

export type PriceSummary = {
  minimumPrice: number;
  recommendedPrice: number;
  safePrice: number;
  maintenanceBasic: number;
  maintenanceStandard: number;
  maintenancePremium: number;
};

export type Client = {
  id: string;
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  notes?: string;
  createdAt: string;
};

export type Project = {
  id: string;
  clientId: string;
  name: string;
  description: string;
  status: 'diagnostico' | 'proposta' | 'aprovado' | 'em desenvolvimento' | 'entregue';
  createdAt: string;
};

export type DiagnosticAnswers = {
  problem: string;
  currentProcess: string;
  users: string;
  features: string;
  data: string;
  appearance: string;
  integrations: string;
  deliveryMaintenance: string;
};

export type Proposal = {
  id: string;
  clientId: string;
  projectId: string;
  createdAt: string;
  complexityScore: number;
  complexityLevel: ComplexityLevel;
  totalHours: number;
  minimumPrice: number;
  recommendedPrice: number;
  safePrice: number;
  maintenanceBasic: number;
  maintenanceStandard: number;
  maintenancePremium: number;
  snapshot: ProposalSnapshot;
};

export type ProposalSnapshot = {
  client: Client;
  project: Project;
  diagnosticAnswers: DiagnosticAnswers;
  complexityMatrix: ComplexityMatrix;
  complexityScore: number;
  complexityLevel: ComplexityLevel;
  estimatedHours: PhaseHours;
  totalHours: number;
  pricingSettings: PricingSettings;
  costs: {
    uniqueDevelopment: {
      aiCreditsCost: number;
      domainCost: number;
      otherCosts: number;
    };
    recurringMaintenance: {
      hostingCost: number;
      supabaseCost: number;
      aiCreditsCost: number;
      otherCosts: number;
    };
  };
  prices: PriceSummary;
  generatedAt: string;
};
