import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <article className="max-w-4xl mx-auto py-6 space-y-8">
      <div>
        <Link
          to="/#projetos"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar aos projetos</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="brand">Categoria</Badge>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            2026
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Detalhes do Projeto: {slug || 'Exemplo'}
        </h1>
        <p className="mt-3 text-lg text-slate-300">
          Visão detalhada do projeto, com stack de tecnologias, arquitetura e desafios de implementação.
        </p>
      </div>

      <div className="h-64 sm:h-96 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500">
        <span>Imagem / Banner do Projeto</span>
      </div>

      <div className="flex flex-wrap gap-4 pt-2">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">
          <Button variant="secondary" className="gap-2">
            <Github className="w-4 h-4" />
            Repositório
          </Button>
        </a>
        <a href="https://exemplo.com" target="_blank" rel="noopener noreferrer">
          <Button className="gap-2">
            <ExternalLink className="w-4 h-4" />
            Acessar Demonstração
          </Button>
        </a>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-800">
        <h2 className="text-xl font-bold text-white">Tecnologias Utilizadas</h2>
        <div className="flex flex-wrap gap-2">
          {['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'].map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 px-3 py-1 bg-slate-800 text-slate-300 border border-slate-700 rounded-lg text-xs font-medium"
            >
              <Tag className="w-3 h-3 text-brand-400" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
