import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import WishesPage from '@/app/wishes/page';

describe('Wishes Page', () => {
  it('renders wishes page with title', () => {
    render(<WishesPage />);
    expect(screen.getByText(/Birthday Wishes/i)).toBeInTheDocument();
  });

  it('displays the main wish message', () => {
    render(<WishesPage />);
    expect(screen.getByText(/Sanya, you make even boring days sparkle/i)).toBeInTheDocument();
  });

  it('shows sunflower reveal button', () => {
    render(<WishesPage />);
    expect(screen.getByText(/Click the sunflower/i)).toBeInTheDocument();
  });

  it('has a back to home link', () => {
    render(<WishesPage />);
    expect(screen.getByText(/Back to Home/i)).toBeInTheDocument();
  });
});
