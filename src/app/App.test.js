import { render, screen, waitFor } from '@testing-library/react';
import PortfolioHero from './Portfolio';

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

test('renders portfolio without crashing', () => {
  render(<PortfolioHero />);
});

test('opens matching project brief when loaded with ?project= slug query param', async () => {
  window.history.replaceState(null, '', '/?project=chromaproof');
  render(<PortfolioHero />);

  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
  expect(screen.getByText(/Live UI & OKLCH Color Accessibility Playground — Solo Creator/i)).toBeInTheDocument();
});
