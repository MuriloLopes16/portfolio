import { describe, it, expect } from 'vitest';
import { supabase } from '../supabase';
import { portfolioService } from '../portfolioService';

describe('Supabase Security and Data Integration (Fase 2)', () => {
  it('allows public read of site_settings with initial seed', async () => {
    const settings = await portfolioService.getSiteSettings();
    expect(settings).not.toBeNull();
    expect(settings?.name).toBe('Murilo de Alencar Lopes');
  });

  it('allows public read of categories with 4 initial seeds', async () => {
    const categories = await portfolioService.getCategories();
    expect(categories.length).toBeGreaterThanOrEqual(4);
    const names = categories.map(c => c.name);
    expect(names).toContain('Frontend');
    expect(names).toContain('Full Stack');
  });

  it('BLOCKS unauthorized write attempts from anonymous client on projects table (RLS check)', async () => {
    const { error } = await supabase.from('projects').insert({
      title: 'Hacked Project',
      slug: 'hacked-project',
      summary: 'Testing RLS bypass',
      description: 'Should fail immediately',
    });

    // PostgreSQL RLS policy should strictly deny anonymous insert
    expect(error).not.toBeNull();
  });

  it('BLOCKS unauthorized write attempts from anonymous client on categories table (RLS check)', async () => {
    const { error } = await supabase.from('categories').insert({
      name: 'Unauthorized Category',
      slug: 'unauthorized-cat',
    });

    expect(error).not.toBeNull();
  });

  it('ALLOWS anonymous client to register a page view (privacy metric)', async () => {
    const { error } = await supabase.from('page_views').insert({
      page_key: 'test_phase_2',
      view_date: new Date().toISOString().split('T')[0],
    });

    expect(error).toBeNull();
  });

  it('guarantees that public service queries only published projects (drafts are private)', async () => {
    const projects = await portfolioService.getPublishedProjects();
    // Every project returned must strictly have status === 'published'
    projects.forEach((proj) => {
      expect(proj.status).toBe('published');
    });
  });
});
