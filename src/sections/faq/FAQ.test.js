import { render, screen, fireEvent, within } from '@testing-library/react';
import FAQ from './FAQ';

describe('FAQ accordion section', () => {
  test('toggles FAQ item open/closed and triggers section navigation links', () => {
    const onNavigate = jest.fn();
    const { container } = render(<FAQ onNavigate={onNavigate} />);

    const qBtn = screen.getByRole('button', { name: /Who is Nico John Colo\?/i });
    expect(qBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(qBtn);
    expect(qBtn).toHaveAttribute('aria-expanded', 'true');
    const answerPanel = container.querySelector('#faq-a-who');
    expect(within(answerPanel).getByText(/Best Presenter at ICDTE 2026 in Okayama, Japan/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /READ MY STORY/i }));
    expect(onNavigate).toHaveBeenCalledWith('about');

    fireEvent.click(qBtn);
    expect(qBtn).toHaveAttribute('aria-expanded', 'false');
  });
});
