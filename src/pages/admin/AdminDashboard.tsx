import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2,
  Tags,
  Award,
  Briefcase,
  Plus,
  ArrowRight,
  Eye,
  FileCheck,
  FileClock,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { adminService } from '../../services/adminService';
import type { Project, Category, Certificate, Experience } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [proj, cat, cert, exp] = await Promise.all([
          adminService.getAllProjects(),
          adminService.getAllCategories(),
          adminService.getAllCertificates(),
          adminService.getAllExperiences(),
        ]);
        setProjects(proj);
        setCategories(cat);
        setCertificates(cert);
        setExperiences(exp);
      } catch (err) {
        console.error('Erro ao carregar dados do dashboard:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <LoadingSpinner message="Carregando estatísticas do painel..." />;
  }

  const publishedCount = projects.filter((p) => p.status === 'published').length;
  const draftCount = projects.filter((p) => p.status === 'draft').length;

  const cards = [
    {
      title: 'Projetos Totais',
      count: projects.length,
      detail: `${publishedCount} publicados • ${draftCount} rascunhos`,
      icon: FolderGit2,
      link: '/admin/projetos',
    },
    {
      title: 'Categorias Ativas',
      count: categories.length,
      detail: 'Organização do portfólio',
      icon: Tags,
      link: '/admin/categorias',
    },
    {
      title: 'Certificados',
      count: certificates.length,
      detail: 'Comprovantes e títulos',
      icon: Award,
      link: '/admin/certificados',
    },
    {
      title: 'Experiências',
      count: experiences.length,
      detail: 'Trajetória profissional',
      icon: Briefcase,
      link: '/admin/experiencias',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Painel de Controle
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Gerenciamento em tempo real do portfólio profissional via Supabase.
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/admin/projetos">
            <Button size="sm" className="gap-1.5 shadow-md shadow-brand-500/20">
              <Plus className="w-4 h-4" />
              Gerenciar Projetos
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              to={item.link}
              className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{item.title}</span>
                <div className="p-2.5 rounded-xl bg-slate-800 text-brand-400 group-hover:text-brand-300 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4">
                <span className="text-3xl font-extrabold text-white">{item.count}</span>
                <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Projects and Quick Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects Table */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-brand-400" />
              <span>Últimos Projetos Cadastrados</span>
            </h2>
            <Link
              to="/admin/projetos"
              className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
            >
              <span>Ver todos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {projects.length > 0 ? (
            <div className="divide-y divide-slate-800/80">
              {projects.slice(0, 5).map((project) => (
                <div key={project.id} className="py-3 flex items-center justify-between">
                  <div className="min-w-0 pr-4">
                    <h3 className="text-sm font-semibold text-slate-200 truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {project.category?.name || 'Sem categoria'} • {project.technologies.join(', ') || 'Nenhuma tecnologia'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        project.status === 'published'
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                          : 'bg-amber-950/60 text-amber-400 border border-amber-800/40'
                      }`}
                    >
                      {project.status === 'published' ? (
                        <>
                          <FileCheck className="w-3 h-3" />
                          <span>Publicado</span>
                        </>
                      ) : (
                        <>
                          <FileClock className="w-3 h-3" />
                          <span>Rascunho</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-6 text-center">
              Nenhum projeto cadastrado no banco de dados ainda.
            </p>
          )}
        </div>

        {/* Status da Plataforma */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>Integridade da Segurança</span>
          </h2>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <p className="font-semibold text-emerald-400">Row Level Security Ativo</p>
              <p className="text-slate-400 mt-1">
                Todas as alterações são autenticadas no Supabase com permissões criptográficas.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <p className="font-semibold text-brand-400">Proteção de Rascunhos</p>
              <p className="text-slate-400 mt-1">
                Itens com status <em>draft</em> ficam invisíveis a visitantes e bots públicos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
