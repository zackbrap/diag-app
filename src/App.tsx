import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { AuthProvider } from './contexts/AuthContext';
import { AppDataProvider } from './contexts/AppDataContext';
import { ClientsPage } from './pages/ClientsPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { LoginPage } from './pages/LoginPage';
import { PricingPage } from './pages/PricingPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProposalsPage } from './pages/ProposalsPage';

export function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="/clientes" element={<ClientsPage />} />
            <Route path="/projetos" element={<ProjectsPage />} />
            <Route path="/diagnostico" element={<DiagnosticPage />} />
            <Route path="/precificacao" element={<PricingPage />} />
            <Route path="/propostas" element={<ProposalsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppDataProvider>
    </AuthProvider>
  );
}
