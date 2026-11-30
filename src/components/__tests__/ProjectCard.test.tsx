import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ProjectCard } from '../ProjectCard';
import type { Project } from '../../types';

describe('ProjectCard component (3D Flip & Pastel Design)', () => {
  const mockProject: Project = {
    id: 'proj-1',
    category_id: 'cat-1',
    category: {
      id: 'cat-1',
      name: 'Dados',
      slug: 'dados',
      sort_order: 1,
      created_at: new Date().toISOString(),
    },
    title: 'Custo Hospitalar',
    slug: 'custo-hospitalar',
    summary: 'Análise detalhada de custos hospitalares com Python e Power BI.',
    description: 'Pipeline completo de ETL e dashboard analítico em Star Schema.',
    cover_path: null,
    technologies: ['Python', 'Power BI'],
    repository_url: 'https://github.com/MuriloLopes16/custo-hospitalar',
    demo_url: 'https://app.powerbi.com/custo',
    status: 'published',
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  it('renders project title, category tag, and technologies', () => {
    render(
      <BrowserRouter>
        <ProjectCard project={mockProject} index={0} />
      </BrowserRouter>
    );

    expect(screen.getAllByText('Custo Hospitalar').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Dados').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Power BI')).toBeInTheDocument();
  });

  it('applies cyclic pastel background classes based on index', () => {
    const { container: container0 } = render(
      <BrowserRouter>
        <ProjectCard project={mockProject} index={0} />
      </BrowserRouter>
    );
    expect(container0.querySelector('.bg-\\[\\#D2EBD4\\]')).not.toBeNull();

    const { container: container1 } = render(
      <BrowserRouter>
        <ProjectCard project={mockProject} index={1} />
      </BrowserRouter>
    );
    expect(container1.querySelector('.bg-\\[\\#FCD7D7\\]')).not.toBeNull();
  });

  it('toggles is-flipped class on card click for touch/mobile interaction', () => {
    const { container } = render(
      <BrowserRouter>
        <ProjectCard project={mockProject} index={2} />
      </BrowserRouter>
    );

    const cardContainer = screen.getByRole('region', { name: /custo hospitalar/i });
    const inner = container.querySelector('.card-flip-inner');
    expect(inner).not.toBeNull();
    expect(inner?.classList.contains('is-flipped')).toBe(false);

    // Clique no card ativa o flip
    fireEvent.click(cardContainer);
    expect(inner?.classList.contains('is-flipped')).toBe(true);

    // Clique novamente desfaz o flip
    fireEvent.click(cardContainer);
    expect(inner?.classList.contains('is-flipped')).toBe(false);
  });

  it('renders action link with accessible aria-label', () => {
    render(
      <BrowserRouter>
        <ProjectCard project={mockProject} index={3} />
      </BrowserRouter>
    );

    const projectLink = screen.getByRole('link', { name: /ver projeto custo hospitalar/i });
    expect(projectLink).toHaveAttribute('href', 'https://app.powerbi.com/custo');
  });
});
