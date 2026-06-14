import { FileDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { complexityLabels, phaseLabels } from '../data/defaults';
import { useAppData } from '../contexts/AppDataContext';
import { calculatePrices, estimateHours, formatCurrency, getComplexityLevel, getComplexityScore, getTotalHours } from '../lib/calculations';
import { generateProposalPdf } from '../lib/pdf';
import type { ComplexityKey, ComplexityScore, DiagnosticAnswers, PhaseKey } from '../types';

const answerFields: Array<{ key: keyof DiagnosticAnswers; label: string }> = [
  { key: 'problem', label: 'Problema' },
  { key: 'currentProcess', label: 'Processo atual' },
  { key: 'users', label: 'Usuarios' },
  { key: 'features', label: 'Funcionalidades' },
  { key: 'data', label: 'Dados' },
  { key: 'appearance', label: 'Aparencia' },
  { key: 'integrations', label: 'Integracoes' },
  { key: 'deliveryMaintenance', label: 'Entrega e manutencao' },
];

export function DiagnosticPage() {
  const {
    clients,
    projects,
    diagnosticAnswers,
    setDiagnosticAnswers,
    complexityMatrix,
    setComplexityMatrix,
    basePhaseHours,
    pricingSettings,
    createProposal,
  } = useAppData();
  const [selectedClientId, setSelectedClientId] = useState(clients[0]?.id ?? '');
  const clientProjects = useMemo(
    () => projects.filter((project) => project.clientId === selectedClientId),
    [projects, selectedClientId],
  );
  const [selectedProjectId, setSelectedProjectId] = useState(clientProjects[0]?.id ?? '');
  const [warning, setWarning] = useState('');
  const client = clients.find((item) => item.id === selectedClientId);
  const project = projects.find((item) => item.id === selectedProjectId);
  const score = getComplexityScore(complexityMatrix);
  const level = getComplexityLevel(score);
  const estimatedHours = estimateHours(basePhaseHours, level);
  const totalHours = getTotalHours(estimatedHours);
  const prices = calculatePrices(totalHours, pricingSettings);

  useEffect(() => {
    if (!clients.some((item) => item.id === selectedClientId)) {
      setSelectedClientId(clients[0]?.id ?? '');
    }
  }, [clients, selectedClientId]);

  useEffect(() => {
    const nextProjects = projects.filter((item) => item.clientId === selectedClientId);
    if (!nextProjects.some((item) => item.id === selectedProjectId)) {
      setSelectedProjectId(nextProjects[0]?.id ?? '');
    }
  }, [projects, selectedClientId, selectedProjectId]);

  function validateProposal() {
    const filledAnswers = Object.values(diagnosticAnswers).filter((answer) => answer.trim().length > 0).length;
    const hasValidMatrix = Object.values(complexityMatrix).every((value) => value >= 1 && value <= 5);

    if (!client) return 'Selecione um cliente antes de gerar a proposta.';
    if (!project) return 'Selecione um projeto antes de gerar a proposta.';
    if (!project.name.trim()) return 'O projeto selecionado precisa ter nome.';
    if (filledAnswers < 3) return 'Preencha pelo menos 3 blocos do diagnostico antes de gerar a proposta.';
    if (!hasValidMatrix) return 'Revise a matriz de complexidade antes de gerar a proposta.';
    return '';
  }

  function handleProposal() {
    const validationMessage = validateProposal();
    if (validationMessage) {
      setWarning(validationMessage);
      return;
    }
    if (!client || !project) return;
    const proposal = createProposal(client.id, project.id);
    if (!proposal) {
      setWarning('Nao foi possivel criar a proposta para o cliente e projeto selecionados.');
      return;
    }
    setWarning('');
    generateProposalPdf({
      snapshot: proposal.snapshot,
      proposal,
    });
  }

  return (
    <>
      <PageHeader
        title="Diagnostico"
        description="Conduza a entrevista, pontue a complexidade e gere uma proposta objetiva ainda durante a reuniao."
      />
      <section className="mb-5 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Cliente</span>
          <select
            className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            value={selectedClientId}
            onChange={(event) => setSelectedClientId(event.target.value)}
          >
            <option value="">Selecione um cliente</option>
            {clients.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Projeto</span>
          <select
            className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            value={selectedProjectId}
            onChange={(event) => setSelectedProjectId(event.target.value)}
            disabled={!selectedClientId || clientProjects.length === 0}
          >
            <option value="">Selecione um projeto</option>
            {clientProjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </section>
      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {answerFields.map((field) => (
            <label key={field.key} className="block rounded-md border border-slate-200 bg-white p-4 shadow-soft">
              <span className="font-semibold text-ink">{field.label}</span>
              <textarea
                className="focus-ring mt-2 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                value={diagnosticAnswers[field.key]}
                onChange={(event) => setDiagnosticAnswers((current) => ({ ...current, [field.key]: event.target.value }))}
              />
            </label>
          ))}
        </div>
        <aside className="space-y-4">
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="font-bold text-ink">Matriz de complexidade</h3>
            <div className="mt-4 space-y-4">
              {Object.entries(complexityLabels).map(([key, label]) => (
                <label key={key} className="block">
                  <span className="flex items-center justify-between text-sm font-medium text-slate-700">
                    {label}
                    <strong>{complexityMatrix[key as ComplexityKey]}</strong>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={complexityMatrix[key as ComplexityKey]}
                    onChange={(event) =>
                      setComplexityMatrix((current) => ({
                        ...current,
                        [key]: Number(event.target.value) as ComplexityScore,
                      }))
                    }
                    className="mt-2 w-full accent-brand"
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="font-bold text-ink">Resultado automatico</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-slate-100 p-3">
                <span className="text-muted">Pontuacao</span>
                <p className="text-xl font-bold text-ink">{score}</p>
              </div>
              <div className="rounded-md bg-slate-100 p-3">
                <span className="text-muted">Classe</span>
                <p className="text-xl font-bold text-ink">{level}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {Object.entries(estimatedHours).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-700">{phaseLabels[key as PhaseKey]}</span>
                  <strong>{value}h</strong>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-slate-200 pt-4 text-sm">
              <p className="flex justify-between"><span>Total de horas</span><strong>{totalHours}h</strong></p>
              <p className="mt-2 flex justify-between"><span>Preco recomendado</span><strong>{formatCurrency(prices.recommendedPrice)}</strong></p>
            </div>
            {warning && <p className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800">{warning}</p>}
            <button onClick={handleProposal} className="focus-ring mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 font-semibold text-white">
              <FileDown size={18} />
              Gerar proposta PDF
            </button>
          </div>
        </aside>
      </section>
    </>
  );
}
