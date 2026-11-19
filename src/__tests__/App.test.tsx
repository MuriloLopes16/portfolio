import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App root component', () => {
  it('renders initial home view with brand title and hero heading', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /Ir para página inicial/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getAllByText(/Portfólio/i).length).toBeGreaterThan(0);
  });
});
