import { render, screen, fireEvent } from '@testing-library/react';
import Hero from './Hero';

describe('Hero comic landing section', () => {
  test('renders headline, bio, portrait, and social links without locked cover UI', () => {
    render(<Hero onViewWork={jest.fn()} onNavigate={jest.fn()} />);

    expect(screen.getByRole('heading', { name: 'NICO JOHN COLO' })).toBeInTheDocument();
    expect(screen.getByText(/FULL-STACK DEVELOPER/i)).toBeInTheDocument();
    expect(screen.getByText(/Okayama, Japan/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Nico John Colo/i)).toHaveAttribute('src', '/nico-hero-grid.png');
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

  test('switches frame-by-frame superhero head gaze angles when hovering around Hero', () => {
    const rafSpy = jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 1;
    });
    const { container } = render(<Hero onViewWork={jest.fn()} onNavigate={jest.fn()} />);

    const spriteStage = container.querySelector('.nico-sprite-hero');
    spriteStage.getBoundingClientRect = () => ({ left: 400, top: 200, width: 300, height: 300 });

    // Move top-left -> expects col 0, row 0
    fireEvent(window, new MouseEvent('pointermove', { clientX: 120, clientY: 50 }));
    expect(spriteStage).toHaveAttribute('data-gaze-col', '0');
    expect(spriteStage).toHaveAttribute('data-gaze-row', '0');

    // Move straight right -> expects col 2, row 1
    fireEvent(window, new MouseEvent('pointermove', { clientX: 820, clientY: 326 }));
    expect(spriteStage).toHaveAttribute('data-gaze-col', '2');
    expect(spriteStage).toHaveAttribute('data-gaze-row', '1');

    // Move bottom-left -> expects col 0, row 2
    fireEvent(window, new MouseEvent('pointermove', { clientX: 180, clientY: 640 }));
    expect(spriteStage).toHaveAttribute('data-gaze-col', '0');
    expect(spriteStage).toHaveAttribute('data-gaze-row', '2');

    // Center deadzone -> snaps back to straight center (col 1, row 1)
    fireEvent(window, new MouseEvent('pointermove', { clientX: 550, clientY: 326 }));
    expect(spriteStage).toHaveAttribute('data-gaze-col', '1');
    expect(spriteStage).toHaveAttribute('data-gaze-row', '1');

    rafSpy.mockRestore();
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

  test('renders Role Lens switcher and updates Hero subtitle dynamically', () => {
    const onSelectRole = jest.fn();
    const { rerender } = render(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="all" onSelectRole={onSelectRole} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'UI/UX' }));
    expect(onSelectRole).toHaveBeenCalledWith('uiux');

    rerender(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="pm" onSelectRole={onSelectRole} />
    );
    expect(screen.getByText(/PROJECT MANAGER • AGILE SCRUM DELIVERY/i)).toBeInTheDocument();
  });

  test('morphs Hero illustrated SVG scene stage cleanly across Role Lenses', () => {
    const { container, rerender } = render(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="all" onSelectRole={jest.fn()} />
    );
    expect(container.querySelector('.hero-right-zone')).toHaveAttribute('data-lens', 'all');
    expect(container.querySelector('.hero-scene-stamp')).toHaveTextContent('ISSUE #01 • FULL DECK');

    rerender(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="uiux" onSelectRole={jest.fn()} />
    );
    expect(container.querySelector('.hero-right-zone')).toHaveAttribute('data-lens', 'uiux');
    expect(container.querySelector('.hero-scene-stamp')).toHaveTextContent('LENS • PIXEL CRAFT');

    rerender(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="pm" onSelectRole={jest.fn()} />
    );
    expect(container.querySelector('.hero-right-zone')).toHaveAttribute('data-lens', 'pm');
    expect(container.querySelector('.hero-scene-stamp')).toHaveTextContent('LENS • SHIP ON TIME');

    rerender(
      <Hero onViewWork={jest.fn()} onNavigate={jest.fn()} activeRole="fullstack" onSelectRole={jest.fn()} />
    );
    expect(container.querySelector('.hero-right-zone')).toHaveAttribute('data-lens', 'fullstack');
    expect(container.querySelector('.hero-scene-stamp')).toHaveTextContent('LENS • DEPLOY 200 OK');
  });
});
