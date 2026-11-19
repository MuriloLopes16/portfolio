import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, FolderGit2 } from 'lucide-react';
import type { Project } from '../types';
import { Badge } from './Badge';
import { portfolioService } from '../services/portfolioService';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const coverUrl = portfolioService.getPublicMediaUrl(project.cover_path);

  return (
    <article className="group flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-slate-700 hover:shadow-xl transition-all duration-300">
      {/* Cover Image or Placeholder */}
      <div className="relative h-48 w-full bg-slate-800/80 overflow-hidden flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Capa do projeto ${project.title}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-500 group-hover:text-slate-400 transition-colors">
            <FolderGit2 className="w-12 h-12 stroke-[1.5]" />
          </div>
        )}

        {project.category && (
          <div className="absolute top-3 right-3">
            <Badge variant="brand">{project.category.name}</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">
            <Link to={`/projetos/${project.slug}`} className="focus:outline-none focus:underline">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-slate-300 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Links and Actions */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            {project.repository_url && (
              <a
                href={project.repository_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                aria-label={`Código fonte do projeto ${project.title}`}
              >
                <Github className="w-4 h-4" />
                <span>Código</span>
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors"
                aria-label={`Demonstração ao vivo do projeto ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </a>
            )}
          </div>

          <Link
            to={`/projetos/${project.slug}`}
            className="flex items-center gap-1 font-medium text-slate-300 hover:text-brand-400 transition-colors"
          >
            <span>Detalhes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
