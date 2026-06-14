import { FormEvent, useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAppData } from '../contexts/AppDataContext';

export function ClientsPage() {
  const { clients, addClient } = useAppData();
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', notes: '' });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    addClient(form);
    setForm({ name: '', company: '', email: '', phone: '', notes: '' });
  }

  return (
    <>
      <PageHeader title="Clientes" description="Registre contatos e contexto comercial antes de abrir um diagnostico." />
      <form onSubmit={handleSubmit} className="mb-6 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-2">
        <input className="focus-ring rounded-md border border-slate-300 px-3 py-2" placeholder="Nome" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        <input className="focus-ring rounded-md border border-slate-300 px-3 py-2" placeholder="Empresa" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
        <input className="focus-ring rounded-md border border-slate-300 px-3 py-2" placeholder="E-mail" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <input className="focus-ring rounded-md border border-slate-300 px-3 py-2" placeholder="Telefone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
        <textarea className="focus-ring rounded-md border border-slate-300 px-3 py-2 md:col-span-2" placeholder="Observacoes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
        <button className="focus-ring flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 font-semibold text-white md:w-fit">
          <Plus size={18} />
          Adicionar cliente
        </button>
      </form>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <article key={client.id} className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="font-bold text-ink">{client.name}</h3>
            <p className="mt-1 text-sm text-muted">{client.company}</p>
            <p className="mt-3 text-sm text-slate-700">{client.email}</p>
            <p className="text-sm text-slate-700">{client.phone}</p>
            {client.notes && <p className="mt-3 text-sm leading-6 text-muted">{client.notes}</p>}
          </article>
        ))}
      </section>
    </>
  );
}
