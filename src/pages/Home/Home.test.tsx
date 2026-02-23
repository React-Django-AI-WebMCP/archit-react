import { describe, it, expect } from 'vitest';
import { render, screen } from '@/__tests__/utils';
import { HomePage } from '@/pages/Home';

describe('HomePage', () => {
  it('renders app name', () => {
    render(<HomePage />);
    expect(screen.getByText('archit-react')).toBeInTheDocument();
  });
});
