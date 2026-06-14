import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { complexityLabels, phaseLabels } from '../data/defaults';
import { formatCurrency, getTotalHours } from './calculations';
import type { ComplexityMatrix, PhaseHours, Proposal, ProposalSnapshot } from '../types';

export function generateProposalPdf({
  proposal,
  snapshot,
}: {
  proposal: Proposal;
  snapshot: ProposalSnapshot;
}) {
  const doc = new jsPDF();
  const { client, project, diagnosticAnswers, complexityMatrix, estimatedHours, pricingSettings } = snapshot;

  doc.setFontSize(18);
  doc.text('Proposta comercial - DiagApp', 14, 18);
  doc.setFontSize(11);
  doc.text(`Cliente: ${client.name}`, 14, 28);
  doc.text(`Projeto: ${project.name}`, 14, 35);
  doc.text(`Data: ${new Date(snapshot.generatedAt).toLocaleDateString('pt-BR')}`, 14, 42);

  autoTable(doc, {
    startY: 50,
    head: [['Resumo', 'Valor']],
    body: [
      ['Complexidade', `${proposal.complexityLevel} (${proposal.complexityScore} pontos)`],
      ['Horas estimadas', `${proposal.totalHours}h`],
      ['Preco minimo', formatCurrency(proposal.minimumPrice)],
      ['Preco recomendado', formatCurrency(proposal.recommendedPrice)],
      ['Preco com reserva comercial de seguranca', formatCurrency(proposal.safePrice)],
    ],
  });

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 8,
    head: [['Fase', 'Horas']],
    body: Object.entries(estimatedHours).map(([key, value]) => [phaseLabels[key as keyof PhaseHours], `${value}h`]),
    foot: [['Total', `${getTotalHours(estimatedHours)}h`]],
  });

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 8,
    head: [['Criterio', 'Pontuacao']],
    body: Object.entries(complexityMatrix).map(([key, value]) => [complexityLabels[key as keyof ComplexityMatrix], String(value)]),
  });

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 8,
    head: [['Manutencao', 'Mensalidade']],
    body: [
      ['Basica', formatCurrency(proposal.maintenanceBasic)],
      ['Padrao', formatCurrency(proposal.maintenanceStandard)],
      ['Premium', formatCurrency(proposal.maintenancePremium)],
    ],
  });

  doc.addPage();
  doc.setFontSize(14);
  doc.text('Diagnostico', 14, 18);
  autoTable(doc, {
    startY: 26,
    head: [['Bloco', 'Resposta']],
    body: [
      ['Problema', diagnosticAnswers.problem],
      ['Processo atual', diagnosticAnswers.currentProcess],
      ['Usuarios', diagnosticAnswers.users],
      ['Funcionalidades', diagnosticAnswers.features],
      ['Dados', diagnosticAnswers.data],
      ['Aparencia', diagnosticAnswers.appearance],
      ['Integracoes', diagnosticAnswers.integrations],
      ['Entrega e manutencao', diagnosticAnswers.deliveryMaintenance],
    ],
    styles: { cellWidth: 'wrap', overflow: 'linebreak' },
    columnStyles: { 0: { cellWidth: 45 }, 1: { cellWidth: 130 } },
  });

  doc.setFontSize(10);
  doc.text('Garantia tecnica padrao: 30 dias. Bugs e novas funcionalidades sao tratados separadamente.', 14, 280);
  doc.text(`Hora tecnica configurada: ${formatCurrency(pricingSettings.hourlyRate)}. Extras apos 30 dias sao cobrados por hora ou pacote.`, 14, 286);
  doc.save(`proposta-${project.name.toLowerCase().replace(/\s+/g, '-')}.pdf`);
}
