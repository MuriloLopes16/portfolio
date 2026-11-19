import React from 'react';
import type { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (slug: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2" role="region" aria-label="Filtro de categorias de projetos">
      <button
        onClick={() => onSelectCategory(null)}
        aria-pressed={selectedCategory === null}
        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
          selectedCategory === null
            ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25 ring-2 ring-brand-400/50'
            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
        }`}
      >
        Todos
      </button>

      {categories.map((category) => {
        const isSelected = selectedCategory === category.slug;
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.slug)}
            aria-pressed={isSelected}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              isSelected
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25 ring-2 ring-brand-400/50'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
            }`}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
};
