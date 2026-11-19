import React from 'react';
import { Award, ExternalLink, FileText, Calendar } from 'lucide-react';
import type { Certificate } from '../types';
import { portfolioService } from '../services/portfolioService';

interface CertificateCardProps {
  certificate: Certificate;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate }) => {
  const fileUrl = portfolioService.getPublicMediaUrl(certificate.file_path);

  const formatYear = (dateStr: string) => {
    try {
      return dateStr.split('-')[0] || dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 hover:border-slate-700/80 hover:bg-slate-900/60 transition-all flex flex-col justify-between space-y-4">
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-lg bg-brand-950/60 border border-brand-800/40 text-brand-400 shrink-0">
          <Award className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base text-white truncate" title={certificate.title}>
            {certificate.title}
          </h3>
          <p className="text-xs text-brand-400/90 mt-0.5">{certificate.issuer}</p>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Emitido em {formatYear(certificate.issue_date)}</span>
          </div>

          {certificate.description && (
            <p className="mt-2 text-xs text-slate-400 line-clamp-2">
              {certificate.description}
            </p>
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-800/80 flex items-center gap-4 text-xs">
        {certificate.credential_url && (
          <a
            href={certificate.credential_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Validar credencial</span>
          </a>
        )}

        {fileUrl && (
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Ver certificado</span>
          </a>
        )}
      </div>
    </article>
  );
};
