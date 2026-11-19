import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag, AlertCircle, FolderGit2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Skeleton } from '../components/SkeletonLoader';
import { portfolioService } from '../services/portfolioService';
import type { Project } from '../types';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProject = async () => {
      if (!slug) return;
      setIsLoading(true);
      setHasError(false);

      try {
        const data = await portfolioService.getProjectBySlug(slug);
        if (isMounted) {
          setProject(data);
          if (data) {
            // Métrica anônima de visualização de projeto
            portfolioService.recordPageView('project_detail', data.id);
          }
        }
      } catch (err) {
        console.error('Erro ao buscar detalhes do projeto:', err);
        if (isMounted) setHasError(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchProject();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <article className="max-w-4xl mx-auto py-8 space-y-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-72 sm:h-96 w-full rounded-2xl" />
        <div className="flex gap-4">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </article>
    );
  }

  if (hasError || !project) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-6">
        <div className="w-12 h-12 bg-red-950/50 border border-red-800/40 rounded-full flex items-center justify-center text-red-400 mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Projeto não encontrado</h1>
          <p className="mt-2 text-sm text-slate-400">
            O projeto solicitado não existe, ainda está em modo rascunho ou foi despublicado.
          </p>
        </div>
        <div>
          <Link to="/#projetos">
            <Button className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Voltar aos projetos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const coverUrl = portfolioService.getPublicMediaUrl(project.cover_path);

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return null;
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
    } catch {
      return null;
    }
  };

  const formattedDate = formatDate(project.published_at || project.created_at);

  return (
    <article className="max-w-4xl mx-auto py-6 space-y-8 animate-fadeIn">
      {/* Navegação de Retorno */}
      <div>
        <Link
          to="/#projetos"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar aos projetos</span>
        </Link>

        {/* Metadados e Cabeçalho */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          {project.category && (
            <Badge variant="brand">{project.category.name}</Badge>
          )}
          {formattedDate && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {project.title}
        </h1>

        <p className="mt-3 text-lg text-slate-300 leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Capa do Projeto */}
      <div className="relative h-64 sm:h-96 rounded-2xl bg-slate-800 border border-slate-700/80 overflow-hidden flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Capa de ${project.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-500">
            <FolderGit2 className="w-16 h-16 stroke-[1.5]" />
            <span className="mt-2 text-xs font-medium text-slate-400">Projeto sem imagem de capa</span>
          </div>
        )}
      </div>

      {/* Ações / Links Externos */}
      <div className="flex flex-wrap gap-4 pt-1">
        {project.repository_url && (
          <a href={project.repository_url} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" className="gap-2">
              <Github className="w-4 h-4" />
              Ver Código Fonte
            </Button>
          </a>
        )}

        {project.demo_url && (
          <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
            <Button className="gap-2 shadow-lg shadow-brand-500/20">
              <ExternalLink className="w-4 h-4" />
              Acessar Demonstração
            </Button>
          </a>
        )}
      </div>

      {/* Tecnologias */}
      {project.technologies && project.technologies.length > 0 && (
        <div className="space-y-3 pt-6 border-t border-slate-800">
          <h2 className="text-base font-semibold text-white">Tecnologias Utilizadas</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium"
              >
                <Tag className="w-3.5 h-3.5 text-brand-400" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Descrição Detalhada */}
      <div className="space-y-4 pt-6 border-t border-slate-800">
        <h2 className="text-xl font-bold text-white">Sobre o Projeto</h2>
        <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
          {project.description}
        </div>
      </div>
    </article>
  );
};
