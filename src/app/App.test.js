import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import PortfolioHero from './Portfolio';

const originalScrollTo = window.scrollTo;

beforeEach(() => {
  window.scrollTo = jest.fn();
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  window.scrollTo = originalScrollTo;
});

test('renders portfolio, footer, toggles comic SFX and Night Mode cleanly', () => {
  render(<PortfolioHero />);
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /Footer chapter navigation/i })).toBeInTheDocument();

  const sfxBtn = screen.getByRole('button', { name: /Mute comic sound effects/i });
  expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(sfxBtn);
  expect(screen.getByRole('button', { name: /Enable comic sound effects/i })).toHaveAttribute(
    'aria-pressed',
    'false'
  );

  const themeBtn = screen.getByRole('button', { name: /Switch to Night Mode/i });
  expect(themeBtn).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(themeBtn);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  expect(window.localStorage.getItem('nico-portfolio-theme')).toBe('dark');
  expect(screen.getByRole('button', { name: /Switch to Day Mode/i })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
});

test('opens matching project brief and applies ?role= lens when loaded with query params', async () => {
  window.history.replaceState(null, '', '/?project=chromaproof&role=pm');
  render(<PortfolioHero />);

  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
  expect(screen.getByText(/Live UI & OKLCH Color Accessibility Playground — Solo Creator/i)).toBeInTheDocument();
  expect(screen.getByText(/PROJECT MANAGER • AGILE SCRUM DELIVERY/i)).toBeInTheDocument();
});

test('Comic Issue HUD steps chapters via buttons and [ / ] shortcuts and hides behind modals', () => {
  render(<PortfolioHero />);

  const hud = screen.getByLabelText(/Comic issue page navigator/i);
  expect(hud).toHaveTextContent(/01\/07/i);
  expect(hud).toHaveTextContent(/COVER/i);

  const nextBtn = screen.getByRole('button', { name: /Next chapter/i });
  fireEvent.click(nextBtn);
  expect(hud).toHaveTextContent(/02\/07/i);
  expect(hud).toHaveTextContent(/DOSSIER/i);

  fireEvent.keyDown(window, { key: ']' });
  expect(hud).toHaveTextContent(/03\/07/i);
  expect(hud).toHaveTextContent(/MISSIONS/i);

  fireEvent.keyDown(window, { key: '[' });
  expect(hud).toHaveTextContent(/02\/07/i);

  fireEvent.click(screen.getByRole('button', { name: /Open quick command palette/i }));
  expect(hud).toHaveAttribute('aria-hidden', 'true');
});
