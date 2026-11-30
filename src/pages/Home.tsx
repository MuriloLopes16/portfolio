import React, { useEffect, useState, useMemo } from 'react';
import { ArrowRight, Github, Linkedin, MessageSquare, FolderGit2, Award, Briefcase } from 'lucide-react';
import { Button } from '../components/Button';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProjectCard } from '../components/ProjectCard';
import { CertificateCard } from '../components/CertificateCard';
import { ExperienceItem } from '../components/ExperienceItem';
import { ProjectCardSkeleton, Skeleton } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { portfolioService } from '../services/portfolioService';
import type { Project, Category, Certificate, Experience, SiteSettings } from '../types';

// Tecnologias exibidas conforme CONTEXTO.md
const CORE_TECHNOLOGIES = [
  'SQL',
  'Python (Pandas, NumPy)',
  'Power BI (DAX, Star Schema)',
  'Qlik',
  'Excel',
  'Databricks',
  'PySpark',
  'Delta Lake',
  'n8n',
  'Power Automate',
  'Git e GitHub',
];

export const Home: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [settingsData, categoriesData, projectsData, certificatesData, experiencesData] = await Promise.all([
        portfolioService.getSiteSettings(),
        portfolioService.getCategories(),
        portfolioService.getPublishedProjects(),
        portfolioService.getCertificates(),
        portfolioService.getExperiences(),
      ]);

      setSettings(settingsData);
      setCategories(categoriesData);
      setProjects(projectsData);
      setCertificates(certificatesData);
      setExperiences(experiencesData);

      // Registrar métrica agregada anônima (sem coletar IP ou identificadores)
      portfolioService.recordPageView('home');
    } catch (err: unknown) {
      console.error('Falha ao carregar dados do portfólio:', err);
      setError('Não foi possível carregar as informações do portfólio no momento.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtragem de projetos por categoria/seção
  const filteredProjects = useMemo(() => {
    if (!selectedCategory) return projects;
    return projects.filter((p) => p.category?.slug === selectedCategory);
  }, [projects, selectedCategory]);

  const fullName = settings?.name || 'Murilo de Alencar Lopes';
  const shortBio =
    settings?.bio ||
    'Projetos em dados, inteligência de negócios, desenvolvimento e automações focados em impacto real e arquitetura confiável.';
  
  // Regra 2 de CONTEXTO.md: "O botão 'Entrar em contato' leva ao perfil do LinkedIn, nunca a e-mail."
  const linkedinUrl = settings?.linkedin_url || 'https://www.linkedin.com/in/murilo-de-alencar-lopes-55532524a/';
  const githubUrl = settings?.github_url || 'https://github.com/MuriloLopes16?tab=repositories';

  return (
    <div className="space-y-24 py-4 max-w-5xl mx-auto">
      {/* Alerta de erro de conexão, se houver */}
      {error && (
        <ErrorMessage
          title="Erro de Conexão"
          message={error}
          onRetry={loadData}
          className="my-4"
        />
      )}

      {/* =====================================================================
          1. Hero / Apresentação
          Regra 4: O título principal é o nome completo. Sem cargo nem frase de efeito.
          Regra 1 e 2: Sem e-mail, botão leva ao LinkedIn.
          ===================================================================== */}
      <section id="inicio" className="text-center py-10 sm:py-16 space-y-6 max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          {fullName}
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
          {shortBio}
        </p>

        {/* Botões de Ação */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a href="#projetos">
            <Button size="lg" className="rounded-full px-6 shadow-md shadow-brand-500/10">
              <span>Ver projetos</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Entrar em contato via LinkedIn"
          >
            <Button variant="outline" size="lg" className="rounded-full px-6">
              <Linkedin className="w-4 h-4 mr-1.5 text-brand-400" />
              <span>Entrar em contato</span>
            </Button>
          </a>
        </div>
      </section>

      {/* =====================================================================
          2. Seção de Projetos
          Cards com 3D flip e ciclo de cores pastel (--p1 a --p5)
          ===================================================================== */}
      <section id="projetos" className="space-y-8 scroll-mt-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Projetos Selecionados
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Soluções completas abrangendo pipelines de dados, painéis analíticos, dev e fluxos de automação.
          </p>
        </div>

        {/* Chips de Filtro por Seção */}
        {categories.length > 0 && (
          <div className="flex justify-center">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        )}

        {/* Grade de Cards com Flip 3D */}
        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center"
            aria-label="Carregando projetos"
          >
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum projeto encontrado"
            description={
              selectedCategory
                ? 'Nenhum projeto cadastrado nesta seção no momento.'
                : 'Os projetos estão sendo preparados e serão exibidos em breve.'
            }
            icon={<FolderGit2 className="w-8 h-8" />}
            action={
              selectedCategory ? (
                <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)}>
                  Ver todos os projetos
                </Button>
              ) : undefined
            }
          />
        )}
      </section>

      {/* =====================================================================
          3. Seção de Experiência Profissional
          Renderizada apenas quando houver itens cadastrados no banco
          ===================================================================== */}
      {(isLoading || experiences.length > 0) && (
        <section id="experiencias" className="space-y-8 scroll-mt-12">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold">
              <Briefcase className="w-4 h-4" />
              <span>Trajetória</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Experiência Profissional
            </h2>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
              {experiences.map((exp) => (
                <ExperienceItem key={exp.id} experience={exp} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          4. Seção de Certificados & Especializações
          Renderizada apenas quando houver itens cadastrados no banco
          ===================================================================== */}
      {(isLoading || certificates.length > 0) && (
        <section id="certificados" className="space-y-8 scroll-mt-12">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold">
              <Award className="w-4 h-4" />
              <span>Qualificações</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Certificados &amp; Especializações
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-28 w-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <CertificateCard key={cert.id} certificate={cert} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          5. Bloco "Tecnologias"
          Tags centralizadas com estilo grafite #2A2A2D e texto gelo #E6EBEF
          ===================================================================== */}
      <section className="py-10 border-t border-slate-800/80 space-y-6 text-center">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Tecnologias & Ferramentas
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Stack e ecossistema utilizados na entrega de soluções
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto pt-2">
          {CORE_TECHNOLOGIES.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#2A2A2D] text-[#E6EBEF] border border-white/10 shadow-sm transition-transform hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* =====================================================================
          6. Bloco "Vamos conversar"
          Texto curto e botões LinkedIn e GitHub (zero exposição de e-mail)
          ===================================================================== */}
      <section
        id="contato"
        className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 sm:p-12 text-center space-y-6 max-w-2xl mx-auto"
      >
        <div className="w-12 h-12 rounded-full bg-brand-950/80 border border-brand-700/40 text-brand-400 flex items-center justify-center mx-auto">
          <MessageSquare className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Vamos conversar?</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
            Aberto para conexões, discussões sobre projetos de dados, arquitetura e novas oportunidades.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de Murilo Lopes no LinkedIn"
          >
            <Button size="lg" className="rounded-full px-6 gap-2">
              <Linkedin className="w-4 h-4" />
              <span>Conectar no LinkedIn</span>
            </Button>
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de Murilo Lopes no GitHub"
          >
            <Button variant="secondary" size="lg" className="rounded-full px-6 gap-2">
              <Github className="w-4 h-4" />
              <span>Ver GitHub</span>
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
