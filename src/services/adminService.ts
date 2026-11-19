import { supabase } from './supabase';
import type { Project, Category, Certificate, Experience, SiteSettings, ProjectStatus } from '../types';

export const adminService = {
  // ============================================================================
  // Gerenciamento de Upload de Mídia (Supabase Storage)
  // ============================================================================
  async uploadMedia(
    file: File,
    folder: 'covers' | 'certificates' | 'general' = 'covers'
  ): Promise<{ path: string | null; error: Error | null }> {
    try {
      // 1. Validação de tamanho (máximo 5MB)
      const MAX_SIZE_BYTES = 5 * 1024 * 1024;
      if (file.size > MAX_SIZE_BYTES) {
        return { path: null, error: new Error('O arquivo excede o limite máximo permitido de 5MB.') };
      }

      // 2. Validação de formato (MIME types permitidos)
      const ALLOWED_TYPES = [
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/svg+xml',
        'application/pdf',
      ];
      if (!ALLOWED_TYPES.includes(file.type)) {
        return {
          path: null,
          error: new Error('Tipo de arquivo não permitido. Envie imagens (JPG, PNG, WebP, SVG) ou documentos PDF.'),
        };
      }

      // 3. Sanitização e nome único
      const fileExt = file.name.split('.').pop()?.toLowerCase() || 'bin';
      const cleanFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = `${folder}/${cleanFileName}`;

      const { error: uploadError } = await supabase.storage
        .from('portfolio-media')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        return { path: null, error: uploadError };
      }

      return { path: filePath, error: null };
    } catch (err) {
      return { path: null, error: err as Error };
    }
  },

  async deleteMedia(path: string): Promise<{ error: Error | null }> {
    try {
      const { error } = await supabase.storage.from('portfolio-media').remove([path]);
      return { error };
    } catch (err) {
      return { error: err as Error };
    }
  },

  // ============================================================================
  // Projetos (CRUD Completo)
  // ============================================================================
  async getAllProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*, category:categories(*)')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'category'>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select('*, category:categories(*)')
      .single();

    if (error) throw error;
    return data;
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    // Remover propriedades de join antes do update
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { category, ...cleanUpdates } = updates;

    const { data, error } = await supabase
      .from('projects')
      .update(cleanUpdates)
      .eq('id', id)
      .select('*, category:categories(*)')
      .single();

    if (error) throw error;
    return data;
  },

  async deleteProject(id: string): Promise<void> {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw error;
  },

  async toggleProjectStatus(id: string, currentStatus: ProjectStatus): Promise<ProjectStatus> {
    const nextStatus: ProjectStatus = currentStatus === 'published' ? 'draft' : 'published';
    const publishedAt = nextStatus === 'published' ? new Date().toISOString() : null;

    const { error } = await supabase
      .from('projects')
      .update({
        status: nextStatus,
        published_at: publishedAt,
      })
      .eq('id', id);

    if (error) throw error;
    return nextStatus;
  },

  // ============================================================================
  // Categorias (CRUD Completo)
  // ============================================================================
  async getAllCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createCategory(category: Omit<Category, 'id' | 'created_at'>): Promise<Category> {
    const { data, error } = await supabase
      .from('categories')
      .insert([category])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category> {
    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteCategory(id: string): Promise<void> {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
  },

  // ============================================================================
  // Certificados (CRUD Completo)
  // ============================================================================
  async getAllCertificates(): Promise<Certificate[]> {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createCertificate(certificate: Omit<Certificate, 'id' | 'created_at'>): Promise<Certificate> {
    const { data, error } = await supabase
      .from('certificates')
      .insert([certificate])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateCertificate(id: string, updates: Partial<Certificate>): Promise<Certificate> {
    const { data, error } = await supabase
      .from('certificates')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteCertificate(id: string): Promise<void> {
    const { error } = await supabase.from('certificates').delete().eq('id', id);
    if (error) throw error;
  },

  // ============================================================================
  // Experiências (CRUD Completo)
  // ============================================================================
  async getAllExperiences(): Promise<Experience[]> {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createExperience(experience: Omit<Experience, 'id' | 'created_at'>): Promise<Experience> {
    const { data, error } = await supabase
      .from('experiences')
      .insert([experience])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateExperience(id: string, updates: Partial<Experience>): Promise<Experience> {
    const { data, error } = await supabase
      .from('experiences')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteExperience(id: string): Promise<void> {
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) throw error;
  },

  // ============================================================================
  // Configurações do Site / Perfil
  // ============================================================================
  async updateSiteSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
    // Buscar id da linha existente
    const { data: existing } = await supabase.from('site_settings').select('id').limit(1).single();

    if (existing?.id) {
      const { data, error } = await supabase
        .from('site_settings')
        .update(settings)
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('site_settings')
        .insert([settings])
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  },
};
