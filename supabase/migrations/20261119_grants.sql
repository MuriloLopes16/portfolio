-- ==============================================================================
-- Ajuste de Permissões (GRANTS) para os papéis anon e authenticated no Supabase
-- ==============================================================================

-- 1. Garantir acesso ao schema public
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Conceder permissão de leitura (SELECT) para o papel anon (visitante público)
-- O controle fino de quais linhas são lidas é restrito pelas políticas de RLS
GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.projects TO anon;
GRANT SELECT ON public.project_images TO anon;
GRANT SELECT ON public.certificates TO anon;
GRANT SELECT ON public.experiences TO anon;
GRANT SELECT ON public.site_settings TO anon;

-- 3. Conceder permissão de inserção de métricas anônimas
GRANT INSERT ON public.page_views TO anon;

-- 4. Conceder permissões completas para o papel authenticated (administrador logado)
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO authenticated;
