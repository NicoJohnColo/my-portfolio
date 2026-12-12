import { render, screen, fireEvent } from '@testing-library/react';
import CommandPalette from './CommandPalette';

describe('CommandPalette (Ctrl+K)', () => {
  test('filters commands and triggers selected project brief callback', () => {
    const onClose = jest.fn();
    const onOpenProject = jest.fn();

    render(
      <CommandPalette
        isOpen={true}
        onClose={onClose}
        onNavigate={jest.fn()}
        onOpenProject={onOpenProject}
        onOpenResume={jest.fn()}
        onOpenChat={jest.fn()}
        onToast={jest.fn()}
      />
    );

    const search = screen.getByLabelText('Search quick commands');
    fireEvent.change(search, { target: { value: 'ChromaProof' } });

    const option = screen.getByRole('option', { name: /ChromaProof/i });
    fireEvent.click(option);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onOpenProject).toHaveBeenCalledWith(6);
  });

  test('triggers Resume preview and NICO-BOT quick actions via keyboard', () => {
    const onOpenResume = jest.fn();
    const onClose = jest.fn();

    render(
      <CommandPalette
        isOpen={true}
        onClose={onClose}
        onNavigate={jest.fn()}
        onOpenProject={jest.fn()}
        onOpenResume={onOpenResume}
        onOpenChat={jest.fn()}
        onToast={jest.fn()}
      />
    );

    const search = screen.getByLabelText('Search quick commands');
    fireEvent.change(search, { target: { value: 'Preview Resume' } });
    fireEvent.keyDown(search.parentElement, { key: 'Enter' });

    expect(onClose).toHaveBeenCalled();
    expect(onOpenResume).toHaveBeenCalled();
  });
});
