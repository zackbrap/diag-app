import { FormEvent, useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAppData } from '../contexts/AppDataContext';

export function ProjectsPage() {
  const { clients, projects, addProject } = useAppData();
  const [form, setForm] = useState({
    clientId: clients[0]?.id ?? '',
    name: '',
    description: '',
    status: 'diagnostico' as const,
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    addProject(form);
    setForm({ clientId: clients[0]?.id ?? '', name: '', description: '', status: 'diagnostico' });
  }

  return (
    <>
      <PageHeader title="Projetos" description="Organize cada oportunidade antes de aplicar o questionario e gerar a proposta." />
      <form onSubmit={handleSubmit} className="mb-6 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-2">
        <select className="focus-ring rounded-md border border-slate-300 px-3 py-2" value={form.clientId} onChange={(event) => setForm({ ...form, clientId: event.target.value })}>
          {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
        </select>
        <input className="focus-ring rounded-md border border-slate-300 px-3 py-2" placeholder="Nome do projeto" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        <textarea className="focus-ring rounded-md border border-slate-300 px-3 py-2 md:col-span-2" placeholder="Descricao" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
        <button className="focus-ring flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 font-semibold text-white md:w-fit">
          <Plus size={18} />
          Adicionar projeto
        </button>
      </form>
      <section className="space-y-3">
        {projects.map((project) => (
          <article key={project.id} className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-ink">{project.name}</h3>
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{project.status}</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
