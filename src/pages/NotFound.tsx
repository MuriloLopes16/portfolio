import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { Button } from '../components/Button';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-6xl sm:text-8xl font-black text-slate-800 tracking-widest">
        404
      </span>
      <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-white">
        Página não encontrada
      </h1>
      <p className="mt-2 text-sm text-slate-400 max-w-md">
        O link acessado não existe ou foi movido. Verifique o endereço digitado ou retorne à página inicial.
      </p>
      <div className="mt-6">
        <Link to="/">
          <Button className="gap-2">
            <HomeIcon className="w-4 h-4" />
            Voltar para o início
          </Button>
        </Link>
      </div>
    </div>
  );
};
