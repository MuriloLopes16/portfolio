import { supabase } from './supabase';
import type { Project, Category, Certificate, Experience, SiteSettings } from '../types';

export const portfolioService = {
  // Configurações do site
  async getSiteSettings(): Promise<SiteSettings | null> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .single();

    if (error) {
      console.warn('Erro ao carregar site_settings:', error.message);
      return null;
    }
    return data;
  },

  // Categorias
  async getCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.warn('Erro ao carregar categorias:', error.message);
      return [];
    }
    return data || [];
  },

  // Projetos públicos (apenas status = 'published')
  async getPublishedProjects(categorySlug?: string): Promise<Project[]> {
    let query = supabase
      .from('projects')
      .select('*, category:categories(*)')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });

    if (categorySlug) {
      // Filtrar por categoria se informada
      const { data: cat } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', categorySlug)
        .single();

      if (cat) {
        query = query.eq('category_id', cat.id);
      }
    }

    const { data, error } = await query;
    if (error) {
      console.warn('Erro ao carregar projetos:', error.message);
      return [];
    }
    return data || [];
  },

  // Detalhe de projeto por slug (apenas publicado)
  async getProjectBySlug(slug: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*, category:categories(*)')
      .eq('slug', slug)
      .eq('status', 'published')
      .single();

    if (error) {
      console.warn('Erro ao carregar projeto por slug:', error.message);
      return null;
    }
    return data;
  },

  // Certificados
  async getCertificates(): Promise<Certificate[]> {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.warn('Erro ao carregar certificados:', error.message);
      return [];
    }
    return data || [];
  },

  // Experiências
  async getExperiences(): Promise<Experience[]> {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.warn('Erro ao carregar experiências:', error.message);
      return [];
    }
    return data || [];
  },

  // Registrar visualização de página (anônimo e minimizado)
  async recordPageView(pageKey: string, projectId?: string): Promise<void> {
    try {
      await supabase.from('page_views').insert({
        page_key: pageKey,
        project_id: projectId || null,
        view_date: new Date().toISOString().split('T')[0],
      });
    } catch (e) {
      // Falha silenciosa para não degradar a experiência do usuário
      console.debug('Métrica não registrada:', e);
    }
  },

  // Utilitário para URL pública de imagens do Storage
  getPublicMediaUrl(path: string | null | undefined): string | null {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
    return data?.publicUrl || null;
  },
};
