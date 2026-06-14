import { FileDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAppData } from '../contexts/AppDataContext';
import { formatCurrency } from '../lib/calculations';
import { generateProposalPdf } from '../lib/pdf';

export function ProposalsPage() {
  const { proposals } = useAppData();

  return (
    <>
      <PageHeader title="Historico de propostas" description="Consulte as propostas geradas e baixe novamente o PDF comercial." />
      <section className="space-y-3">
        {proposals.length === 0 && (
          <div className="rounded-md border border-slate-200 bg-white p-5 text-sm text-muted shadow-soft">
            Nenhuma proposta gerada ainda.
          </div>
        )}
        {proposals.map((proposal) => {
          const { client, project } = proposal.snapshot;
          return (
            <article key={proposal.id} className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-ink">{project.name}</h3>
                  <p className="mt-1 text-sm text-muted">{client.name} - {new Date(proposal.createdAt).toLocaleDateString('pt-BR')}</p>
                </div>
                <button
                  onClick={() => generateProposalPdf({ proposal, snapshot: proposal.snapshot })}
                  className="focus-ring flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <FileDown size={16} />
                  PDF
                </button>
              </div>
              <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
                <p><span className="block text-muted">Complexidade</span><strong>{proposal.complexityLevel}</strong></p>
                <p><span className="block text-muted">Horas</span><strong>{proposal.totalHours}h</strong></p>
                <p><span className="block text-muted">Recomendado</span><strong>{formatCurrency(proposal.recommendedPrice)}</strong></p>
                <p><span className="block text-muted">Mensal padrao</span><strong>{formatCurrency(proposal.maintenanceStandard)}</strong></p>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
