import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import PortfolioHero from './Portfolio';

afterEach(() => {
  window.history.replaceState(null, '', '/');
  window.localStorage.clear();
});

test('renders portfolio, footer, and toggles comic SFX cleanly', () => {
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
});

test('opens matching project brief and applies ?role= lens when loaded with query params', async () => {
  window.history.replaceState(null, '', '/?project=chromaproof&role=pm');
  render(<PortfolioHero />);

  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
  expect(screen.getByText(/Live UI & OKLCH Color Accessibility Playground — Solo Creator/i)).toBeInTheDocument();
  expect(screen.getByText(/PROJECT MANAGER • AGILE SCRUM DELIVERY/i)).toBeInTheDocument();
});
