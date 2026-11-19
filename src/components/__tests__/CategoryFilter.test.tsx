import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CategoryFilter } from '../CategoryFilter';
import type { Category } from '../../types';

describe('CategoryFilter component', () => {
  const mockCategories: Category[] = [
    { id: '1', name: 'Frontend', slug: 'frontend', sort_order: 1, created_at: '' },
    { id: '2', name: 'Backend', slug: 'backend', sort_order: 2, created_at: '' },
  ];

  it('renders all category options and handles selection', () => {
    const handleSelect = vi.fn();

    render(
      <CategoryFilter
        categories={mockCategories}
        selectedCategory={null}
        onSelectCategory={handleSelect}
      />
    );

    expect(screen.getByRole('button', { name: 'Todos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Frontend' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Backend' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Frontend' }));
    expect(handleSelect).toHaveBeenCalledWith('frontend');

    fireEvent.click(screen.getByRole('button', { name: 'Todos' }));
    expect(handleSelect).toHaveBeenCalledWith(null);
  });
});
