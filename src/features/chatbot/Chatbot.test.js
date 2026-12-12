import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Chatbot from './Chatbot';

describe('Chatbot Gemini AI integration & local fallback', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('renders AI response and action buttons from /api/chat when available', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        text: 'Nico built ChromaProof using React, TypeScript, and OKLCH contrast math.',
        actions: [{ label: 'CHROMAPROOF REPO ↗', type: 'link', target: 'https://github.com/NicoJohnColo/ChromaProof' }]
      })
    });

    render(<Chatbot isOpen={true} onToggle={jest.fn()} onNavigate={jest.fn()} />);

    const input = screen.getByLabelText('Type your question');
    fireEvent.change(input, { target: { value: 'Why did Nico build ChromaProof?' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(
        screen.getByText('Nico built ChromaProof using React, TypeScript, and OKLCH contrast math.')
      ).toBeInTheDocument();
    });

    expect(screen.getByRole('link', { name: 'CHROMAPROOF REPO ↗' })).toHaveAttribute(
      'href',
      'https://github.com/NicoJohnColo/ChromaProof'
    );
  });

  test('renders animated superhero sprite avatar, header badge, and non-truncated input controls', () => {
    const { container } = render(<Chatbot isOpen={true} onToggle={jest.fn()} onNavigate={jest.fn()} />);

    expect(screen.getByText('HERO AI')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ask about Vocaboo, OJT, skills...')).toBeInTheDocument();
    expect(container.querySelectorAll('.nico-sprite-badge')).toHaveLength(1);
    expect(container.querySelector('.nico-sprite-sheet')).toHaveAttribute('src', '/nico-hero-grid.png');
  });

  test('renders animated launcher sprite avatar when closed and switches cleanly', () => {
    const { container } = render(<Chatbot isOpen={false} onToggle={jest.fn()} onNavigate={jest.fn()} />);

    expect(container.querySelectorAll('.nico-sprite-badge')).toHaveLength(2);
    expect(container.querySelectorAll('.nico-sprite-sheet')).toHaveLength(2);
  });

  test('falls back cleanly to local faqData matcher when /api/chat returns 503', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({ error: 'AI assistant unavailable' })
    });

    render(<Chatbot isOpen={true} onToggle={jest.fn()} onNavigate={jest.fn()} />);

    const input = screen.getByLabelText('Type your question');
    fireEvent.change(input, { target: { value: 'What are your OJT hours?' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/500-hour OJT/i)).toBeInTheDocument();
    });
  });
});
