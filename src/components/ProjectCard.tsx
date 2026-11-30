import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, BarChart2 } from 'lucide-react';
import type { Project } from '../types';
import { portfolioService } from '../services/portfolioService';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

// 5 cores pastel cíclicas definidas em CONTEXTO.md
const PASTEL_COLORS = [
  'bg-[#D2EBD4]', // --p1 Verde
  'bg-[#FCD7D7]', // --p2 Pêssego
  'bg-[#D4EDF9]', // --p3 Azul
  'bg-[#E4DBF5]', // --p4 Lilás
  'bg-[#FCEEB5]', // --p5 Amarelo
];

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const coverUrl = portfolioService.getPublicMediaUrl(project.cover_path);
  const pastelBg = PASTEL_COLORS[index % PASTEL_COLORS.length];

  const handleCardClick = (e: React.MouseEvent) => {
    // Se clicar em um link ou botão dentro do card, não alterna o flip
    if ((e.target as HTMLElement).closest('a, button')) {
      return;
    }
    setIsFlipped(!isFlipped);
  };

  const projectUrl = project.demo_url || project.repository_url;

  return (
    <div
      className="card-perspective w-full max-w-[340px] h-[390px] mx-auto group select-none cursor-pointer"
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (!(e.target as HTMLElement).closest('a, button')) {
            e.preventDefault();
            setIsFlipped(!isFlipped);
          }
        }
      }}
      tabIndex={0}
      role="region"
      aria-label={`Projeto ${project.title}. Pressione espaço ou enter para ver detalhes.`}
    >
      <div className={`card-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* ==================== FRENTE DO CARD ==================== */}
        <div
          className={`card-face card-face-front ${pastelBg} text-[#1F1F1D] p-6 flex flex-col justify-between shadow-lg border border-black/10 rounded-2xl overflow-hidden`}
        >
          {/* Topo: Categoria e Miniatura Decorativa / Capa */}
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <span className="text-xs uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full bg-black/10 text-[#1F1F1D]">
                {project.category?.name || 'Projeto'}
              </span>
              <span className="text-[11px] font-semibold text-black/60 flex items-center gap-1">
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Dados & Dev</span>
              </span>
            </div>

            {/* Visual: Capa real ou Gráfico Decorativo de Barras */}
            <div className="mt-4 h-36 w-full rounded-xl overflow-hidden bg-black/5 flex items-center justify-center border border-black/10 relative">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={`Capa de ${project.title}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex items-end justify-center gap-2.5 h-20 w-36 px-4 pb-2">
                  <div className="w-4 h-10 bg-black/20 rounded-t-sm" />
                  <div className="w-4 h-16 bg-black/35 rounded-t-sm" />
                  <div className="w-4 h-12 bg-black/25 rounded-t-sm" />
                  <div className="w-4 h-20 bg-black/45 rounded-t-sm" />
                  <div className="w-4 h-14 bg-black/30 rounded-t-sm" />
                </div>
              )}
            </div>

            {/* Título Principal na Frente */}
            <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight text-[#1F1F1D]">
              {project.title}
            </h3>
          </div>

          {/* Rodapé da Frente com instrução de virar */}
          <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs text-black/70 font-medium">
            <span>Toque ou passe o mouse</span>
            <span className="font-bold flex items-center gap-1">
              Ver detalhes <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* ==================== VERSO DO CARD ==================== */}
        <div
          className={`card-face card-face-back ${pastelBg} text-[#1F1F1D] p-6 flex flex-col justify-between shadow-xl border border-black/10 rounded-2xl overflow-hidden`}
        >
          {/* Header e Descrição */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <span className="text-xs uppercase font-extrabold tracking-wider text-black/70">
                Sobre o projeto
              </span>
              <span className="text-[11px] font-semibold text-black/60">
                {project.category?.name}
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#1F1F1D] leading-tight">
              {project.title}
            </h3>

            <p className="text-xs text-[#1F1F1D]/85 leading-relaxed line-clamp-4">
              {project.description || project.summary}
            </p>
          </div>

          {/* Tecnologias & Ações */}
          <div className="space-y-4 pt-3 border-t border-black/10">
            {project.technologies && project.technologies.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-wider text-black/60">
                  Stack utilizada
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#2A2A2D] text-[#E6EBEF] shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Ações / Links */}
            <div className="flex items-center gap-2 pt-1">
              {projectUrl && (
                <a
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-[#1F1F1D] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow hover:bg-black transition-colors"
                  aria-label={`Ver projeto ${project.title}`}
                >
                  {project.demo_url ? (
                    <>
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Ver projeto</span>
                    </>
                  ) : (
                    <>
                      <Github className="w-3.5 h-3.5" />
                      <span>Repositório</span>
                    </>
                  )}
                </a>
              )}

              <Link
                to={`/projetos/${project.slug}`}
                className="py-2 px-3 rounded-xl bg-black/10 hover:bg-black/20 text-[#1F1F1D] text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                aria-label={`Detalhes completos de ${project.title}`}
              >
                <span>Ficha</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
