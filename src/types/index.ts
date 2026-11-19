export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  created_at: string;
}

export type ProjectStatus = 'draft' | 'published';

export interface Project {
  id: string;
  category_id: string | null;
  category?: Category;
  title: string;
  slug: string;
  summary: string;
  description: string;
  cover_path: string | null;
  technologies: string[];
  repository_url?: string | null;
  demo_url?: string | null;
  status: ProjectStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
  published_at?: string | null;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  storage_path: string;
  alt_text?: string | null;
  sort_order: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url?: string | null;
  file_path?: string | null;
  description?: string | null;
  sort_order: number;
  created_at: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string;
  end_date?: string | null;
  is_current: boolean;
  description: string;
  sort_order: number;
}

export interface SiteSettings {
  id?: string;
  name: string;
  headline: string;
  bio: string;
  github_url?: string;
  linkedin_url?: string;
  email?: string;
  avatar_url?: string;
}

export interface PageViewMetric {
  id: string;
  page_key: string;
  project_id?: string | null;
  view_date: string;
  created_at: string;
}
