import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard, FolderGit2, Tags, Award, Briefcase, BarChart3, LogOut } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // Será integrado com Supabase Auth na Fase 4
    navigate('/admin/login');
  };

  const navLinks = [
    { label: 'Visão Geral', path: '/admin', icon: LayoutDashboard },
    { label: 'Projetos', path: '/admin/projetos', icon: FolderGit2 },
    { label: 'Categorias', path: '/admin/categorias', icon: Tags },
    { label: 'Certificados', path: '/admin/certificados', icon: Award },
    { label: 'Experiências', path: '/admin/experiencias', icon: Briefcase },
    { label: 'Métricas', path: '/admin/metricas', icon: BarChart3 },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/60 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100">Painel Admin</span>
              <span className="text-[10px] bg-brand-900/60 text-brand-300 border border-brand-700/50 px-1.5 py-0.5 rounded">v0.1</span>
            </div>
            <Link
              to="/"
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              title="Voltar ao site público"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ver site</span>
            </Link>
          </div>

          <nav className="space-y-1" aria-label="Menu administrativo">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Encerrar sessão</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
