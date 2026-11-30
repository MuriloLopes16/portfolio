import React from 'react';
import { Github, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="w-full pt-8 pb-4 px-4 flex items-center justify-between max-w-5xl mx-auto">
      <div className="w-8">
        {/* Espaçador para balanceamento visual */}
      </div>

      {/* Regra 3: Topo tem apenas o botão do GitHub (pílula centralizada) */}
      <a
        href="https://github.com/MuriloLopes16"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold shadow-sm transition-all duration-200"
        aria-label="GitHub de Murilo Lopes (@MuriloLopes16)"
      >
        <Github className="w-4 h-4 text-white" />
        <span>github.com/MuriloLopes16</span>
      </a>

      {/* Acesso Admin sutil e discreto */}
      <div className="w-8 flex justify-end">
        <Link
          to="/admin"
          className="text-slate-600 hover:text-slate-400 p-1.5 transition-colors"
          title="Acesso Administrativo"
          aria-label="Acesso ao Painel Administrativo"
        >
          <Shield className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
};
