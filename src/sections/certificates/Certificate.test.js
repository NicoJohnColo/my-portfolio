import { render, screen, fireEvent } from '@testing-library/react';
import Certificates from './Certificate';

describe('Certificates section', () => {
  test('renders ICDTE 2026 featured honor and verified credential badges', () => {
    render(<Certificates />);

    expect(screen.getByText(/Best Presentation — ICDTE 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/AWS Academy Graduate - Cloud Architecting/i)).toBeInTheDocument();
    expect(screen.getByText(/Enterprise Design Thinking Practitioner/i)).toBeInTheDocument();
  });

  test('filters badges accurately by category tab', () => {
    render(<Certificates />);

    fireEvent.click(screen.getByRole('tab', { name: /RESEARCH & HONORS/i }));
    expect(screen.getByText(/Best Presentation — ICDTE 2026/i)).toBeInTheDocument();
    expect(screen.queryByText(/AWS Academy Graduate - Cloud Foundations/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /UI\/UX & DESIGN/i }));
    expect(screen.getByText(/Enterprise Design Thinking Practitioner/i)).toBeInTheDocument();
    expect(screen.queryByText(/Best Presentation — ICDTE 2026/i)).not.toBeInTheDocument();
  });
});
