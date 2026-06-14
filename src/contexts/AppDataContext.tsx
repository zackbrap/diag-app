import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  defaultComplexityMatrix,
  defaultDiagnosticAnswers,
  defaultPhaseHours,
  defaultPricingSettings,
} from '../data/defaults';
import {
  calculatePrices,
  estimateHours,
  getComplexityLevel,
  getComplexityScore,
  getTotalHours,
} from '../lib/calculations';
import type {
  Client,
  ComplexityMatrix,
  DiagnosticAnswers,
  PhaseHours,
  PricingSettings,
  Project,
  Proposal,
} from '../types';

type AppDataContextValue = {
  clients: Client[];
  projects: Project[];
  proposals: Proposal[];
  diagnosticAnswers: DiagnosticAnswers;
  complexityMatrix: ComplexityMatrix;
  basePhaseHours: PhaseHours;
  pricingSettings: PricingSettings;
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  setDiagnosticAnswers: Dispatch<SetStateAction<DiagnosticAnswers>>;
  setComplexityMatrix: Dispatch<SetStateAction<ComplexityMatrix>>;
  setBasePhaseHours: Dispatch<SetStateAction<PhaseHours>>;
  setPricingSettings: Dispatch<SetStateAction<PricingSettings>>;
  createProposal: (clientId: string, projectId: string) => Proposal | null;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);
const STORAGE_PREFIX = 'diagapp:mvp:';

const seedClient: Client = {
  id: 'client-demo',
  name: 'Cliente exemplo',
  company: 'Operacao local',
  email: 'cliente@exemplo.com',
  phone: '(11) 99999-0000',
  notes: 'Use este registro para simular uma proposta.',
  createdAt: new Date().toISOString(),
};

const seedProject: Project = {
  id: 'project-demo',
  clientId: seedClient.id,
  name: 'Aplicativo sob demanda',
  description: 'Diagnostico inicial para app de gestao com painel administrativo.',
  status: 'diagnostico',
  createdAt: new Date().toISOString(),
};

function loadStoredValue<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function loadStoredObject<T extends object>(key: string, fallback: T): T {
  const stored = loadStoredValue<Partial<T>>(key, {});
  return { ...fallback, ...stored };
}

function storeValue<T>(key: string, value: T) {
  localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>(() => loadStoredValue('clients', [seedClient]));
  const [projects, setProjects] = useState<Project[]>(() => loadStoredValue('projects', [seedProject]));
  const [proposals, setProposals] = useState<Proposal[]>(() => loadStoredValue('proposals', []));
  const [diagnosticAnswers, setDiagnosticAnswers] = useState(() =>
    loadStoredObject('diagnosticAnswers', defaultDiagnosticAnswers),
  );
  const [complexityMatrix, setComplexityMatrix] = useState(() =>
    loadStoredObject('complexityMatrix', defaultComplexityMatrix),
  );
  const [basePhaseHours, setBasePhaseHours] = useState(() => loadStoredObject('basePhaseHours', defaultPhaseHours));
  const [pricingSettings, setPricingSettings] = useState(() =>
    loadStoredObject('pricingSettings', defaultPricingSettings),
  );

  useEffect(() => storeValue('clients', clients), [clients]);
  useEffect(() => storeValue('projects', projects), [projects]);
  useEffect(() => storeValue('proposals', proposals), [proposals]);
  useEffect(() => storeValue('diagnosticAnswers', diagnosticAnswers), [diagnosticAnswers]);
  useEffect(() => storeValue('complexityMatrix', complexityMatrix), [complexityMatrix]);
  useEffect(() => storeValue('basePhaseHours', basePhaseHours), [basePhaseHours]);
  useEffect(() => storeValue('pricingSettings', pricingSettings), [pricingSettings]);

  function addClient(client: Omit<Client, 'id' | 'createdAt'>) {
    setClients((current) => [
      { ...client, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...current,
    ]);
  }

  function addProject(project: Omit<Project, 'id' | 'createdAt'>) {
    setProjects((current) => [
      { ...project, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...current,
    ]);
  }

  function createProposal(clientId: string, projectId: string) {
    const client = clients.find((item) => item.id === clientId);
    const project = projects.find((item) => item.id === projectId);
    if (!client || !project) return null;

    const complexityScore = getComplexityScore(complexityMatrix);
    const complexityLevel = getComplexityLevel(complexityScore);
    const estimatedHours = estimateHours(basePhaseHours, complexityLevel);
    const totalHours = getTotalHours(estimatedHours);
    const prices = calculatePrices(totalHours, pricingSettings);
    const generatedAt = new Date().toISOString();
    const proposal: Proposal = {
      id: crypto.randomUUID(),
      clientId,
      projectId,
      createdAt: generatedAt,
      complexityScore,
      complexityLevel,
      totalHours,
      ...prices,
      snapshot: {
        client: { ...client },
        project: { ...project },
        diagnosticAnswers: { ...diagnosticAnswers },
        complexityMatrix: { ...complexityMatrix },
        complexityScore,
        complexityLevel,
        estimatedHours: { ...estimatedHours },
        totalHours,
        pricingSettings: { ...pricingSettings },
        costs: {
          uniqueDevelopment: {
            aiCreditsCost: pricingSettings.aiCreditsCost,
            domainCost: pricingSettings.domainCost,
            otherCosts: pricingSettings.otherCosts,
          },
          recurringMaintenance: {
            hostingCost: pricingSettings.hostingCost,
            supabaseCost: pricingSettings.supabaseCost,
            aiCreditsCost: pricingSettings.aiCreditsCost,
            otherCosts: pricingSettings.otherCosts,
          },
        },
        prices,
        generatedAt,
      },
    };
    setProposals((current) => [proposal, ...current]);
    return proposal;
  }

  const value = useMemo(
    () => ({
      clients,
      projects,
      proposals,
      diagnosticAnswers,
      complexityMatrix,
      basePhaseHours,
      pricingSettings,
      addClient,
      addProject,
      setDiagnosticAnswers,
      setComplexityMatrix,
      setBasePhaseHours,
      setPricingSettings,
      createProposal,
    }),
    [clients, projects, proposals, diagnosticAnswers, complexityMatrix, basePhaseHours, pricingSettings],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const value = useContext(AppDataContext);
  if (!value) throw new Error('useAppData must be used inside AppDataProvider');
  return value;
}
