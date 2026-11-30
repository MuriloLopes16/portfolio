import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RootLayout } from './layouts/RootLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminCertificates } from './pages/admin/AdminCertificates';
import { AdminExperiences } from './pages/admin/AdminExperiences';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminMetrics } from './pages/admin/AdminMetrics';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="projetos/:slug" element={<ProjectDetail />} />
            <Route path="404" element={<NotFound />} />
          </Route>

          {/* Admin Login (Isolated) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="projetos" element={<AdminProjects />} />
            <Route path="categorias" element={<AdminCategories />} />
            <Route path="certificados" element={<AdminCertificates />} />
            <Route path="experiencias" element={<AdminExperiences />} />
            <Route path="configuracoes" element={<AdminSettings />} />
            <Route path="metricas" element={<AdminMetrics />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};
