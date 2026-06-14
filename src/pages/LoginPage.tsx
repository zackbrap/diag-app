import { FormEvent, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function LoginPage() {
  const { isAuthenticated, signIn } = useAuth();
  const [email, setEmail] = useState('dev@diagapp.local');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await signIn(email, password);
    } catch {
      setError('Nao foi possivel entrar. Confira o e-mail e a senha configurados no Supabase.');
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-md bg-brand p-3 text-white">
            <Lock size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">DiagApp</p>
            <h1 className="text-2xl font-bold text-ink">Entrar</h1>
          </div>
        </div>
        <label className="mb-4 block">
          <span className="text-sm font-medium text-slate-700">E-mail</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            type="email"
            required
          />
        </label>
        <label className="mb-4 block">
          <span className="text-sm font-medium text-slate-700">Senha</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            type="password"
            placeholder="Opcional no modo local"
          />
        </label>
        {error && <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button className="focus-ring w-full rounded-md bg-brand px-4 py-2 font-semibold text-white">Acessar</button>
        <p className="mt-4 text-xs leading-5 text-muted">
          Sem variaveis Supabase, o app roda em modo local para demonstracao.
        </p>
      </form>
    </main>
  );
}
