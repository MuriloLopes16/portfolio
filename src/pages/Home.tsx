import React, { useEffect, useState, useMemo } from 'react';
import { ArrowRight, Sparkles, FolderGit2, Award, Briefcase, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from '../components/Button';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProjectCard } from '../components/ProjectCard';
import { ExperienceItem } from '../components/ExperienceItem';
import { CertificateCard } from '../components/CertificateCard';
import { ProjectCardSkeleton, Skeleton } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { portfolioService } from '../services/portfolioService';
import type { Project, Category, Certificate, Experience, SiteSettings } from '../types';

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
      const [
        settingsData,
        categoriesData,
        projectsData,
        certificatesData,
        experiencesData,
      ] = await Promise.all([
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

      // Registrar métrica de visualização de forma anônima e conforme a LGPD
      portfolioService.recordPageView('home');
    } catch (err: unknown) {
      console.error('Falha ao carregar dados do portfólio:', err);
      setError('Não foi possível carregar as informações do portfólio. Verifique sua conexão e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtragem dos projetos em memória
  const filteredProjects = useMemo(() => {
    if (!selectedCategory) return projects;
    return projects.filter((p) => p.category?.slug === selectedCategory);
  }, [projects, selectedCategory]);

  const profileName = settings?.name || 'Murilo de Alencar Lopes';
  const profileHeadline = settings?.headline || 'Engenheiro de Software & Desenvolvedor Full Stack';
  const profileBio = settings?.bio || 'Desenvolvendo aplicações robustas, escaláveis e com propósito através de tecnologias modernas.';
  const emailLink = settings?.email ? `mailto:${settings.email}` : 'mailto:contato@exemplo.com';

  return (
    <div className="space-y-24 py-4">
      {/* Alerta de Erro Global com Botão de Retry */}
      {error && (
        <ErrorMessage
          title="Erro de Conexão"
          message={error}
          onRetry={loadData}
          className="my-6"
        />
      )}

      {/* Hero Section */}
      <section id="inicio" className="flex flex-col items-start gap-6 py-10 md:py-16 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-950/60 text-brand-400 border border-brand-800/40">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{profileHeadline}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Olá, sou <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-brand-400">{profileName}</span>.
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
          {profileBio}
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
            Aplicações entregues com foco em arquitetura limpa, performance e usabilidade.
          </p>
        </div>

        {/* Categories Filter */}
        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}

        {/* Projects Grid / Loading / Empty */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Carregando projetos">
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum projeto encontrado"
            description={
              selectedCategory
                ? 'Ainda não há projetos publicados para a categoria selecionada.'
                : 'Os projetos estão sendo preparados e serão exibidos em breve pelo painel administrativo.'
            }
            icon={<FolderGit2 className="w-8 h-8" />}
            action={
              selectedCategory ? (
                <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)}>
                  Ver todas as categorias
                </Button>
              ) : undefined
            }
          />
        )}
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

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : experiences.length > 0 ? (
          <div className="space-y-4">
            {experiences.map((exp) => (
              <ExperienceItem key={exp.id} experience={exp} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhuma experiência cadastrada"
            description="O histórico profissional será atualizado em breve."
            icon={<Briefcase className="w-8 h-8" />}
          />
        )}
      </section>

      {/* Certificates Section */}
      <section id="certificados" className="space-y-8 scroll-mt-20">
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold mb-1">
            <Award className="w-4 h-4" />
            <span>Qualificações</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Certificados & Especializações</h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        ) : certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum certificado cadastrado"
            description="Os certificados e qualificações serão adicionados pelo painel administrativo."
            icon={<Award className="w-8 h-8" />}
          />
        )}
      </section>

      {/* Contact Section */}
      <section id="contato" className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 sm:p-12 text-center space-y-5">
        <div className="w-12 h-12 bg-brand-900/40 border border-brand-700/40 rounded-full flex items-center justify-center text-brand-400 mx-auto">
          <Mail className="w-6 h-6" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Vamos conversar?</h2>
        <p className="text-slate-400 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
          Sinta-se à vontade para entrar em contato para discutir novos projetos, propostas técnicas ou oportunidades de parceria.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a href={emailLink}>
            <Button size="lg" className="shadow-lg shadow-brand-500/20">
              Enviar Mensagem
            </Button>
          </a>

          {settings?.github_url && (
            <a href={settings.github_url} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg" className="gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </Button>
            </a>
          )}

          {settings?.linkedin_url && (
            <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg" className="gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Button>
            </a>
          )}
        </div>
      </section>
    </div>
  );
};
