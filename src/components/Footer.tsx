import React from 'react';
import { Github, Linkedin, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#0e1015] py-10 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span>&copy; {currentYear} Murilo de Alencar Lopes.</span>
          <span>•</span>
          <span className="text-slate-500">Dados, Dev & Automações</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/MuriloLopes16"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            aria-label="GitHub de Murilo Lopes"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            aria-label="Perfil do LinkedIn de Murilo Lopes"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>

          <Link
            to="/admin"
            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-300 ml-2 transition-colors"
            title="Acesso Administrativo"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
