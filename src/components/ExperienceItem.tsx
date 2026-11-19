import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';
import type { Experience } from '../types';

interface ExperienceItemProps {
  experience: Experience;
}

export const ExperienceItem: React.FC<ExperienceItemProps> = ({ experience }) => {
  const formatDate = (dateStr: string) => {
    try {
      const [year, month] = dateStr.split('-');
      if (!year) return dateStr;
      const monthNames = [
        'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
        'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
      ];
      const monthIndex = month ? parseInt(month, 10) - 1 : 0;
      return `${monthNames[monthIndex] || ''} ${year}`;
    } catch {
      return dateStr;
    }
  };

  const periodString = `${formatDate(experience.start_date)} - ${
    experience.is_current ? 'Presente' : experience.end_date ? formatDate(experience.end_date) : 'Presente'
  }`;

  return (
    <article className="relative pl-6 sm:pl-8 pb-8 last:pb-0 border-l border-slate-800 last:border-transparent group">
      {/* Timeline dot */}
      <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-slate-900 border-2 border-brand-500 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform">
        <Briefcase className="w-3 h-3" />
      </div>

      <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 hover:border-slate-700/80 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white">{experience.role}</h3>
            <p className="text-sm font-medium text-brand-400">{experience.company}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>{periodString}</span>
            </span>
            {experience.is_current && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-800/50">
                Atual
              </span>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {experience.description}
        </p>
      </div>
    </article>
  );
};
