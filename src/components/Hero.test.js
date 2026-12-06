import { render, screen, fireEvent } from '@testing-library/react';
import Hero from './Hero';

describe('Hero comic landing section', () => {
  test('renders headline, bio, portrait, and social links without locked cover UI', () => {
    render(<Hero onViewWork={jest.fn()} onNavigate={jest.fn()} />);

    expect(screen.getByRole('heading', { name: 'NICO JOHN COLO' })).toBeInTheDocument();
    expect(screen.getByText(/FULL-STACK DEVELOPER/i)).toBeInTheDocument();
    expect(screen.getByText(/Okayama, Japan/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Nico John Colo/i)).toHaveAttribute('src', '/nicohome.png');
    expect(screen.getByRole('link', { name: /View or download resume PDF/i })).toHaveAttribute(
      'href',
      '/resume.pdf'
    );
    expect(screen.getByRole('link', { name: /GitHub Profile/i })).toHaveAttribute(
      'href',
      'https://github.com/NicoJohnColo'
    );
    expect(screen.queryByText(/OPEN PORTFOLIO/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/3D ORIGAMI FOLD/i)).not.toBeInTheDocument();
  });

  test('triggers section navigation and project view callbacks', () => {
    const onViewWork = jest.fn();
    const onNavigate = jest.fn();
    render(<Hero onViewWork={onViewWork} onNavigate={onNavigate} />);

    fireEvent.click(screen.getByRole('button', { name: /MORE INFO/i }));
    expect(onNavigate).toHaveBeenCalledWith('about');

    fireEvent.click(screen.getByRole('button', { name: /VIEW PROJECTS/i }));
    expect(onViewWork).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Contact Nico/i }));
    expect(onNavigate).toHaveBeenCalledWith('contacts');

    fireEvent.click(screen.getByRole('button', { name: /ICDTE 2026/i }));
    expect(onNavigate).toHaveBeenCalledWith('certificates');
  });
});
