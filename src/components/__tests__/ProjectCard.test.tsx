import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ProjectCard } from '../ProjectCard';
import type { Project } from '../../types';

describe('ProjectCard component', () => {
  const mockProject: Project = {
    id: 'proj-1',
    category_id: 'cat-1',
    category: {
      id: 'cat-1',
      name: 'Full Stack',
      slug: 'full-stack',
      sort_order: 1,
      created_at: new Date().toISOString(),
    },
    title: 'E-commerce Moderno',
    slug: 'ecommerce-moderno',
    summary: 'Plataforma completa de vendas online.',
    description: 'Descrição detalhada do projeto.',
    cover_path: null,
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    repository_url: 'https://github.com/exemplo/repo',
    demo_url: 'https://demo.exemplo.com',
    status: 'published',
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  it('renders project title, category, technologies and action links', () => {
    render(
      <BrowserRouter>
        <ProjectCard project={mockProject} />
      </BrowserRouter>
    );

    expect(screen.getByText('E-commerce Moderno')).toBeInTheDocument();
    expect(screen.getByText('Full Stack')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();

    const repoLink = screen.getByRole('link', { name: /código fonte do projeto/i });
    expect(repoLink).toHaveAttribute('href', 'https://github.com/exemplo/repo');

    const demoLink = screen.getByRole('link', { name: /demonstração ao vivo/i });
    expect(demoLink).toHaveAttribute('href', 'https://demo.exemplo.com');
  });
});
