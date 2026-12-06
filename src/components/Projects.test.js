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

  test('renders all five featured projects without SOAR or Vocaboo', () => {
    render(<Projects />);

    expect(screen.getByText('CIT MedConnect+')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();
    expect(screen.getByText('Mactan Newtown 360°')).toBeInTheDocument();
    expect(screen.getByText('EventRegister')).toBeInTheDocument();

    expect(screen.queryByText(/SOAR/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Vocaboo/i)).not.toBeInTheDocument();
  });

  test('renders PDF modal buttons, screen gallery, video trigger, GitHub links, and Figma link', () => {
    render(<Projects />);

    const pdfButtons = screen.getAllByRole('button', { name: /PDF 📄/i });
    expect(pdfButtons).toHaveLength(3);

    expect(screen.getByRole('button', { name: /SCREENS 🖼️/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /VIDEO 🎬/i })).toBeInTheDocument();

    const codeLinks = screen.getAllByRole('link', { name: /CODE/i });
    expect(codeLinks.map((a) => a.getAttribute('href'))).toEqual([
      'https://github.com/NicoJohnColo/Cit-MedConnect-',
      'https://github.com/NicoJohnColo/IT342-Colo-BookBud',
      'https://github.com/NicoJohnColo/ContextSwitch',
      'https://github.com/NicoJohnColo/event-registration-qr-checkin'
    ]);

    expect(screen.getByRole('link', { name: /FIGMA/i })).toHaveAttribute(
      'href',
      'https://www.figma.com/design/VFhCD1yn9Fua4shd2uVpS5/NicoJohn_Colo_UI-UX_Challenge?node-id=3-7989&t=GjLOBE7bFc9NPrl8-1'
    );
  });

  test('filters projects by category tab', () => {
    render(<Projects />);

    fireEvent.click(screen.getByRole('tab', { name: /Full-Stack/i }));
    expect(screen.getByText('CIT MedConnect+')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.getByText('EventRegister')).toBeInTheDocument();
    expect(screen.queryByText('ContextSwitch')).not.toBeInTheDocument();
    expect(screen.queryByText('Mactan Newtown 360°')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Mobile & Web/i }));
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.queryByText('CIT MedConnect+')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Front-End/i }));
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();
    expect(screen.queryByText('BookBud')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /UI\/UX Design/i }));
    expect(screen.getByText('Mactan Newtown 360°')).toBeInTheDocument();
    expect(screen.queryByText('ContextSwitch')).not.toBeInTheDocument();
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

  test('opens Mactan Newtown 360° UI screen gallery, navigates screens, and closes', () => {
    render(<Projects />);

    fireEvent.click(screen.getByRole('button', { name: /SCREENS 🖼️/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Screen 1 / 12')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next screen/i }));
    expect(screen.getByText('Screen 2 / 12')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Floor Plan' }));
    expect(screen.getByText('Screen 6 / 12')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close screen gallery modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens EventRegister video walkthrough modal with live links and closes', () => {
    render(<Projects />);

    fireEvent.click(screen.getByRole('button', { name: /VIDEO 🎬/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByLabelText(/EventRegister walkthrough video/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /LIVE APP/i })).toHaveAttribute(
      'href',
      'https://event-registration-qr-checkin.onrender.com'
    );
    expect(screen.getByRole('link', { name: /DRIVE VIDEO/i })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/14x25ZTbarMi-DhkukDmiBo9hg7eeSF0C/view?usp=sharing'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close video modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
