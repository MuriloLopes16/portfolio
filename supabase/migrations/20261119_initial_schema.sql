-- ==============================================================================
-- Migração Inicial: Portfólio Profissional com Painel Administrativo
-- Projeto: Supabase (PostgreSQL + RLS + Storage)
-- ==============================================================================

-- 1. Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Função utilitária para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- 2. Criação das Tabelas
-- ==============================================================================

-- Categorias de Projetos
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Projetos
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_path TEXT,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  repository_url TEXT,
  demo_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ
);

-- Gatilho para atualizar updated_at em projects
DROP TRIGGER IF EXISTS trigger_projects_updated_at ON public.projects;
CREATE TRIGGER trigger_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Imagens adicionais do Projeto (caso haja galeria)
CREATE TABLE IF NOT EXISTS public.project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  alt_text TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Certificações e Cursos
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issue_date DATE NOT NULL,
  credential_url TEXT,
  file_path TEXT,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Experiências Profissionais
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT false,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Configurações e Informações do Perfil (Site Settings)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  headline TEXT NOT NULL,
  bio TEXT NOT NULL,
  github_url TEXT,
  linkedin_url TEXT,
  email TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Gatilho para atualizar updated_at em site_settings
DROP TRIGGER IF EXISTS trigger_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trigger_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Métricas Agregadas e Anônimas de Visualização de Páginas
-- Em total conformidade com a LGPD: não armazena IP, fingerprint, nome ou dados de visitante
CREATE TABLE IF NOT EXISTS public.page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key TEXT NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  view_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- 3. Índices para Otimização de Consultas
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category_id);
CREATE INDEX IF NOT EXISTS idx_projects_sort ON public.projects(sort_order);
CREATE INDEX IF NOT EXISTS idx_project_images_project ON public.project_images(project_id);
CREATE INDEX IF NOT EXISTS idx_certificates_sort ON public.certificates(sort_order);
CREATE INDEX IF NOT EXISTS idx_experiences_sort ON public.experiences(sort_order);
CREATE INDEX IF NOT EXISTS idx_page_views_date ON public.page_views(view_date);
CREATE INDEX IF NOT EXISTS idx_page_views_page ON public.page_views(page_key);

-- ==============================================================================
-- 4. Row Level Security (RLS) — Ativação Obrigatória em Todas as Tabelas
-- ==============================================================================

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 4.1 Políticas de Leitura Pública (Anônimo)
-- ------------------------------------------------------------------------------

-- Categorias são públicas para consulta
CREATE POLICY "Public read categories"
  ON public.categories FOR SELECT
  USING (true);

-- Projetos: público pode ler APENAS projetos com status 'published'
CREATE POLICY "Public read published projects"
  ON public.projects FOR SELECT
  USING (status = 'published');

-- Imagens de projetos: público pode ler imagens apenas se o projeto estiver publicado
CREATE POLICY "Public read images of published projects"
  ON public.project_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_images.project_id
      AND projects.status = 'published'
    )
  );

-- Certificados são públicos
CREATE POLICY "Public read certificates"
  ON public.certificates FOR SELECT
  USING (true);

-- Experiências são públicas
CREATE POLICY "Public read experiences"
  ON public.experiences FOR SELECT
  USING (true);

-- Configurações do site são públicas
CREATE POLICY "Public read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

-- Métricas: público pode apenas INSERIR contagem de visualização
CREATE POLICY "Public insert page views"
  ON public.page_views FOR INSERT
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 4.2 Políticas Administrativas (Apenas Usuários Autenticados)
-- ------------------------------------------------------------------------------

-- Categorias (CRUD completo)
CREATE POLICY "Admin full access categories"
  ON public.categories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Projetos (CRUD completo, incluindo leitura de rascunhos)
CREATE POLICY "Admin full access projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Imagens de projetos (CRUD completo)
CREATE POLICY "Admin full access project images"
  ON public.project_images FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Certificados (CRUD completo)
CREATE POLICY "Admin full access certificates"
  ON public.certificates FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Experiências (CRUD completo)
CREATE POLICY "Admin full access experiences"
  ON public.experiences FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Configurações do site (CRUD completo)
CREATE POLICY "Admin full access site settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Métricas (leitura e análise agregada restrita ao admin)
CREATE POLICY "Admin read page views"
  ON public.page_views FOR SELECT
  TO authenticated
  USING (true);

-- ==============================================================================
-- 5. Configuração do Storage (Buckets e Políticas)
-- ==============================================================================

-- Criar bucket unificado público para mídia do portfólio (capas, imagens e certificados)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- Limite de 5MB por arquivo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf'];

-- Políticas de acesso ao Storage no schema storage.objects

-- Leitura pública de qualquer arquivo no bucket portfolio-media
DROP POLICY IF EXISTS "Public read portfolio media" ON storage.objects;
CREATE POLICY "Public read portfolio media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

-- Upload permitido apenas para usuário administrador autenticado
DROP POLICY IF EXISTS "Admin upload portfolio media" ON storage.objects;
CREATE POLICY "Admin upload portfolio media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media');

-- Atualização permitida apenas para usuário administrador autenticado
DROP POLICY IF EXISTS "Admin update portfolio media" ON storage.objects;
CREATE POLICY "Admin update portfolio media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'portfolio-media');

-- Exclusão permitida apenas para usuário administrador autenticado
DROP POLICY IF EXISTS "Admin delete portfolio media" ON storage.objects;
CREATE POLICY "Admin delete portfolio media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio-media');

-- ==============================================================================
-- 6. Seeds Iniciais (Dados padrão para inicialização)
-- ==============================================================================

-- Categorias padrão
INSERT INTO public.categories (name, slug, sort_order)
VALUES 
  ('Frontend', 'frontend', 1),
  ('Full Stack', 'full-stack', 2),
  ('Backend & APIs', 'backend-apis', 3),
  ('Mobile', 'mobile', 4)
ON CONFLICT (slug) DO NOTHING;

-- Configurações iniciais do perfil
INSERT INTO public.site_settings (name, headline, bio, github_url, linkedin_url, email)
SELECT 
  'Murilo de Alencar Lopes',
  'Engenheiro de Software & Desenvolvedor Full Stack',
  'Desenvolvedor com foco em soluções modernas, arquitetura web robusta e interfaces acessíveis.',
  'https://github.com/MuriloLopes16?tab=repositories',
  'https://www.linkedin.com/in/murilo-de-alencar-lopes-55532524a/',
  'contato@exemplo.com'
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

-- ==============================================================================
-- 7. Concessão de Permissões (GRANTS)
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.projects TO anon;
GRANT SELECT ON public.project_images TO anon;
GRANT SELECT ON public.certificates TO anon;
GRANT SELECT ON public.experiences TO anon;
GRANT SELECT ON public.site_settings TO anon;
GRANT INSERT ON public.page_views TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO authenticated;
