import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { App } from '../App';

describe('App root component', () => {
  it('renders initial home view with full name, github pill, and no exposed email', async () => {
    const { container } = render(<App />);

    await waitFor(() => {
      // H1 deve conter o nome completo
      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toHaveTextContent(/Murilo de Alencar Lopes/i);
    });

    // Pílula centralizada do GitHub no header
    expect(screen.getByText(/github\.com\/MuriloLopes16/i)).toBeInTheDocument();

    // Botão "Entrar em contato" deve existir
    expect(screen.getByRole('link', { name: /entrar em contato via linkedin/i })).toBeInTheDocument();

    // Regra 1 de CONTEXTO.md: NUNCA expor e-mail em mailto: ou texto público
    const mailtoLinks = container.querySelectorAll('a[href^="mailto:"]');
    expect(mailtoLinks.length).toBe(0);
  });
});
