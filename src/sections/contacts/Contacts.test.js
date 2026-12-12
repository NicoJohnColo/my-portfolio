import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contacts from './Contacts';

describe('Contacts section dispatch & copy actions', () => {
  const originalFetch = global.fetch;
  const originalClipboard = navigator.clipboard;

  afterEach(() => {
    global.fetch = originalFetch;
    Object.defineProperty(navigator, 'clipboard', { value: originalClipboard, configurable: true });
    jest.restoreAllMocks();
  });

  test('copies email to clipboard and triggers toast callback', async () => {
    const writeText = jest.fn().mockResolvedValue();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });
    const onToast = jest.fn();

    render(<Contacts onToast={onToast} />);

    fireEvent.click(screen.getByRole('button', { name: /Copy email address/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('nicojohncolo26@gmail.com');
      expect(onToast).toHaveBeenCalledWith('Email copied to clipboard!', 'success');
    });
  });

  test('submits form payload to /api/contact and displays reference confirmation', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, id: 'msg_999abc', mode: 'inbox_log' })
    });
    const onToast = jest.fn();

    render(<Contacts onToast={onToast} />);

    fireEvent.change(screen.getByLabelText(/CALLSIGN/i), { target: { value: 'Maya Santos' } });
    fireEvent.change(screen.getByLabelText(/COMM FREQUENCY/i), {
      target: { value: 'maya@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/TRANSMISSION DETAILS/i), {
      target: { value: 'Interested in interviewing you for a 500-hour OJT role.' }
    });

    fireEvent.click(screen.getByRole('button', { name: /SEND TRANSMISSION/i }));

    await waitFor(() => {
      expect(screen.getByText(/TRANSMISSION DELIVERED!/i)).toBeInTheDocument();
      expect(screen.getByText(/#msg_999abc/i)).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
  });

  test('surfaces inline error banner and direct mailto fallback when server returns 400/503', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Please enter a valid email address.' })
    });

    render(<Contacts onToast={jest.fn()} />);

    fireEvent.change(screen.getByLabelText(/CALLSIGN/i), { target: { value: 'Maya' } });
    fireEvent.change(screen.getByLabelText(/COMM FREQUENCY/i), { target: { value: 'm@example.com' } });
    fireEvent.change(screen.getByLabelText(/TRANSMISSION DETAILS/i), {
      target: { value: 'Checking your January OJT schedule.' }
    });

    fireEvent.submit(screen.getByRole('button', { name: /SEND TRANSMISSION/i }).closest('form'));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');
      expect(screen.getByRole('link', { name: /Open Email Client/i })).toBeInTheDocument();
    });
  });
});
