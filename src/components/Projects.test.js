import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import Projects from './Projects';

jest.mock('pdfjs-dist/build/pdf', () => ({
  __esModule: true,
  GlobalWorkerOptions: { workerSrc: '' },
  getDocument: jest.fn()
}));

describe('Projects section', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    HTMLCanvasElement.prototype.getContext = jest.fn(() => ({}));

    pdfjsLib.getDocument.mockImplementation((url) => {
      const pages = url.includes('ContextSwitch') ? 10 : 6;
      return {
        promise: Promise.resolve({
          numPages: pages,
          getPage: jest.fn(() =>
            Promise.resolve({
              getViewport: ({ scale }) => ({ width: 1280 * scale, height: 720 * scale }),
              render: jest.fn(() => ({
                promise: Promise.resolve(),
                cancel: jest.fn()
              }))
            })
          ),
          destroy: jest.fn()
        }),
        destroy: jest.fn()
      };
    });
  });

  test('renders CIT MedConnect+, BookBud, and ContextSwitch without SOAR or Vocaboo', () => {
    render(<Projects />);

    expect(screen.getByText('CIT MedConnect+')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();

    expect(screen.queryByText(/SOAR/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Vocaboo/i)).not.toBeInTheDocument();
  });

  test('renders PDF modal buttons and GitHub links for all three projects', () => {
    render(<Projects />);

    const pdfButtons = screen.getAllByRole('button', { name: /PDF 📄/i });
    expect(pdfButtons).toHaveLength(3);

    const codeLinks = screen.getAllByRole('link', { name: /CODE/i });
    expect(codeLinks.map((a) => a.getAttribute('href'))).toEqual([
      'https://github.com/NicoJohnColo/Cit-MedConnect-',
      'https://github.com/NicoJohnColo/IT342-Colo-BookBud',
      'https://github.com/NicoJohnColo/ContextSwitch'
    ]);
  });

  test('filters projects by category tab', () => {
    render(<Projects />);

    fireEvent.click(screen.getByRole('tab', { name: /Full-Stack/i }));
    expect(screen.getByText('CIT MedConnect+')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.queryByText('ContextSwitch')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Mobile & Web/i }));
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.queryByText('CIT MedConnect+')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Front-End/i }));
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();
    expect(screen.queryByText('BookBud')).not.toBeInTheDocument();
  });

  test('opens and closes minimal brief modal', () => {
    render(<Projects />);

    const briefButtons = screen.getAllByRole('button', { name: /BRIEF 📖/i });
    fireEvent.click(briefButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/MySQL \(citmedconnect_db\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /SHOWCASE PDF/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens minimal PDF modal, steps pages, switches PDFs seamlessly, and closes', async () => {
    render(<Projects />);

    const pdfButtons = screen.getAllByRole('button', { name: /PDF 📄/i });
    fireEvent.click(pdfButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Page 1 / 6')).toBeInTheDocument());

    // Step through pages 1 -> 6 and advance cleanly to BookBud
    for (let i = 0; i < 5; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: /Next page/i }));
    }
    expect(screen.getByText('Page 6 / 6')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Next page/i })).toHaveTextContent('Next: BookBud ›');

    // Click Next on final page to step right into BookBud PDF
    fireEvent.click(screen.getByRole('button', { name: /Next page/i }));
    await waitFor(() =>
      expect(screen.getByRole('tab', { name: 'BookBud' })).toHaveAttribute('aria-selected', 'true')
    );
    expect(screen.getByText('Page 1 / 6')).toBeInTheDocument();

    // Switch directly to ContextSwitch PDF tab
    fireEvent.click(screen.getByRole('tab', { name: 'ContextSwitch' }));
    await waitFor(() => expect(screen.getByText('Page 1 / 10')).toBeInTheDocument());

    // Close modal
    fireEvent.click(screen.getByRole('button', { name: /Close PDF modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
