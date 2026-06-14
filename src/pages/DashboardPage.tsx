import { ClipboardList, FileText, FolderKanban, Wallet } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { PageHeader } from '../components/PageHeader';
import { useAppData } from '../contexts/AppDataContext';
import { formatCurrency } from '../lib/calculations';

export function DashboardPage() {
  const { clients, projects, proposals } = useAppData();
  const estimatedValue = proposals.reduce((sum, proposal) => sum + proposal.recommendedPrice, 0);

  return (
    <>
      <PageHeader
        title="Painel de diagnosticos"
        description="Acompanhe clientes, projetos, propostas e valores estimados antes de iniciar o desenvolvimento."
      />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Clientes" value={String(clients.length)} icon={ClipboardList} />
        <MetricCard label="Projetos" value={String(projects.length)} icon={FolderKanban} />
        <MetricCard label="Propostas" value={String(proposals.length)} icon={FileText} />
        <MetricCard label="Valor recomendado" value={formatCurrency(estimatedValue)} icon={Wallet} />
      </section>
      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="font-bold text-ink">Projetos recentes</h3>
          <div className="mt-4 space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="rounded-md border border-slate-200 p-3">
                <p className="font-semibold text-ink">{project.name}</p>
                <p className="mt-1 text-sm text-muted">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="font-bold text-ink">Regras comerciais</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
            <p>Bug e nova funcionalidade devem ser tratados como demandas separadas.</p>
            <p>A garantia tecnica padrao cobre 30 dias apos implantacao.</p>
            <p>Alteracoes extras apos 30 dias entram por hora tecnica ou pacote de horas.</p>
          </div>
        </div>
      </section>
    </>
  );
}
