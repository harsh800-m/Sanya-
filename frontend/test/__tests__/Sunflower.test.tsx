import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sunflower from '@/components/Sunflower';

describe('Sunflower Component', () => {
  it('renders without crashing', () => {
    render(<Sunflower />);
    expect(screen.getByRole('button', { hidden: true })).toBeInTheDocument;
  });

  it('calls onClick when clicked if provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    const { container } = render(<Sunflower onClick={handleClick} />);
    const sunflower = container.firstChild as HTMLElement;
    
    await user.click(sunflower);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies correct size classes', () => {
    const { container, rerender } = render(<Sunflower size="small" />);
    expect(container.firstChild).toHaveClass('w-16', 'h-16');

    rerender(<Sunflower size="large" />);
    expect(container.firstChild).toHaveClass('w-32', 'h-32');
  });

  it('adds cursor-pointer class when onClick is provided', () => {
    const { container } = render(<Sunflower onClick={() => {}} />);
    expect(container.firstChild).toHaveClass('cursor-pointer');
  });
});
