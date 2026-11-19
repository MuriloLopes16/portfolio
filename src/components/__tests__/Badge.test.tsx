import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '../Badge';

describe('Badge component', () => {
  it('renders badge text correctly', () => {
    render(<Badge>Frontend</Badge>);
    expect(screen.getByText('Frontend')).toBeInTheDocument();
  });
});
