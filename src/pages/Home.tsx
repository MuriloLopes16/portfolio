import React from 'react';
import { ArrowRight, Sparkles, FolderGit2, Award, Briefcase, Mail } from 'lucide-react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

export const Home: React.FC = () => {
  return (
    <div className="space-y-24 py-6">
      {/* Hero Section */}
      <section id="inicio" className="flex flex-col items-start gap-6 py-12 md:py-20 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-brand-950/60 text-brand-400 border border-brand-800/40">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Engenheiro de Software & Desenvolvedor Full Stack</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Construindo aplicações robustas, escaláveis e com propósito.
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
          Especializado em arquitetura web moderna, desenvolvimento frontend de alta performance e microsserviços integrados a bancos de dados em nuvem.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#projetos">
            <Button size="lg" className="shadow-lg shadow-brand-500/20">
              Ver projetos
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </a>
          <a href="#contato">
            <Button variant="outline" size="lg">
              Entrar em contato
            </Button>
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projetos" className="space-y-8 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold mb-1">
              <FolderGit2 className="w-4 h-4" />
              <span>Portfólio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Projetos em Destaque</h2>
          </div>
          <p className="text-sm text-slate-400 max-w-xs">
            Aplicações entregues com foco em performance, experiência do usuário e arquitetura limpa.
          </p>
        </div>

        {/* Placeholder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <article
              key={item}
              className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-slate-700 hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-44 bg-slate-800/80 flex items-center justify-center text-slate-500 relative">
                <FolderGit2 className="w-10 h-10 opacity-40 group-hover:scale-105 transition-transform" />
                <span className="absolute top-3 right-3">
                  <Badge variant="brand">Projeto Exemplo</Badge>
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-slate-100 group-hover:text-brand-400 transition-colors">
                    Sistema Integrado #{item}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                    Estrutura inicial pronta para receber os projetos gerenciados pelo painel administrativo.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex gap-1.5">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">React</span>
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">TypeScript</span>
                  </div>
                  <span>Fase 1</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experiencias" className="space-y-8 scroll-mt-20">
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Trajetória</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Experiência Profissional</h2>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">Engenheiro de Software</h3>
              <span className="text-xs text-brand-400 font-medium bg-brand-950/60 border border-brand-800/50 px-2.5 py-1 rounded-full w-fit">
                Atual
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">Desenvolvimento de soluções web escaláveis e produtos digitais.</p>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificados" className="space-y-8 scroll-mt-20">
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold mb-1">
            <Award className="w-4 h-4" />
            <span>Qualificações</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Certificações & Cursos</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 flex items-start gap-4">
            <div className="p-2.5 bg-slate-800 rounded-lg text-brand-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-100">Certificação Técnica de Especialização</h3>
              <p className="text-xs text-slate-400 mt-0.5">Instituição Certificadora • 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 sm:p-12 text-center space-y-4">
        <div className="w-12 h-12 bg-brand-900/40 border border-brand-700/40 rounded-full flex items-center justify-center text-brand-400 mx-auto">
          <Mail className="w-6 h-6" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Vamos conversar?</h2>
        <p className="text-slate-400 max-w-md mx-auto text-sm sm:text-base">
          Tem interesse em novos projetos, colaborações ou oportunidades? Entre em contato por e-mail ou redes profissionais.
        </p>
        <div className="pt-2">
          <a href="mailto:contato@exemplo.com">
            <Button size="lg" className="shadow-lg shadow-brand-500/20">
              Enviar Mensagem
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
