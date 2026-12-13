import { render, screen, fireEvent } from '@testing-library/react';
import About from './About';

describe('About section', () => {
  test('renders origin story, OJT banner, honors, skills, and milestones', () => {
    render(<About onOpenResume={jest.fn()} />);

    expect(screen.getByText('Nico John G. Colo')).toBeInTheDocument();
    expect(screen.getByText(/ICDTE 2026 Japan Best Presenter/i)).toBeInTheDocument();
    expect(screen.getByText(/500-Hour BSIT Internship/i)).toBeInTheDocument();
    expect(screen.getByText('POWER ATTRIBUTES')).toBeInTheDocument();
    expect(screen.getByText('EQUIPPED ARSENAL')).toBeInTheDocument();
    expect(screen.getByText('OpenCodeHub Collaboration')).toBeInTheDocument();
    expect(screen.getByAltText('Nico John Colo')).toHaveAttribute('src', '/nico-about.jpg');
  });

  test('opens inline resume preview when PREVIEW RESUME link is clicked', () => {
    const onOpenResume = jest.fn();
    render(<About onOpenResume={onOpenResume} />);

    fireEvent.click(screen.getByRole('link', { name: /PREVIEW RESUME/i }));
    expect(onOpenResume).toHaveBeenCalledTimes(1);
  });
});
