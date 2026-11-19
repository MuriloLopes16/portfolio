import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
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

        {/* Admin Protected Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="projetos" element={<AdminDashboard />} />
          <Route path="categorias" element={<AdminDashboard />} />
          <Route path="certificados" element={<AdminDashboard />} />
          <Route path="experiencias" element={<AdminDashboard />} />
          <Route path="metricas" element={<AdminDashboard />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </HashRouter>
  );
};
