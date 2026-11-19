import React from 'react';
import { FolderGit2, Tags, Award, Briefcase, Plus, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/Button';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { title: 'Projetos Cadastrados', count: '0', icon: FolderGit2 },
    { title: 'Categorias Ativas', count: '0', icon: Tags },
    { title: 'Certificados', count: '0', icon: Award },
    { title: 'Experiências', count: '0', icon: Briefcase },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Painel de Controle</h1>
          <p className="text-sm text-slate-400 mt-1">
            Gerenciamento central do conteúdo do portfólio profissional.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="gap-1.5">
            <Plus className="w-4 h-4" />
            Novo Projeto
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-5 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-400">{item.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{item.count}</p>
              </div>
              <div className="p-3 bg-slate-800 text-brand-400 rounded-xl">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40">
        <h2 className="text-lg font-semibold text-white mb-2">Status da Integração (Fase 1)</h2>
        <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
          Fundação da aplicação e layout base concluídos. Na <strong>Fase 2</strong>, conectaremos o Supabase para carregar dados reais e autenticação com Row Level Security (RLS).
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-brand-400">
          <span>Próxima etapa: Fase 2 — Banco e integração Supabase</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
};
