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
    window.history.replaceState(null, '', '/');
    HTMLCanvasElement.prototype.getContext = jest.fn(() => ({}));

    pdfjsLib.getDocument.mockImplementation((url) => {
      const pages = url.includes('ContextSwitch') ? 10 : url.includes('ICDTE') ? 1 : 6;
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

  test('renders all eight featured projects including Vocaboo, ChromaProof, and ServiceNow with roles & metrics', () => {
    render(<Projects />);

    expect(screen.getByText('Vocaboo')).toBeInTheDocument();
    expect(screen.getByText('CIT MedConnect+')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();
    expect(screen.getByText('Mactan Newtown 360°')).toBeInTheDocument();
    expect(screen.getByText('EventRegister')).toBeInTheDocument();
    expect(screen.getByText('ChromaProof')).toBeInTheDocument();
    expect(screen.getByText('Ocean Haven & ReceiVo')).toBeInTheDocument();

    expect(screen.getByText('Team Lead • PM & Full-Stack')).toBeInTheDocument();
    expect(screen.getByText(/ICDTE 2026 Best Presenter/i)).toBeInTheDocument();
    expect(screen.getByText(/OKLCH \+ WCAG\/APCA/i)).toBeInTheDocument();
  });

  test('renders PDF buttons, screen gallery, video trigger, live links, GitHub links, and Figma link', () => {
    render(<Projects />);

    const pdfButtons = screen.getAllByRole('button', { name: /PDF 📄/i });
    expect(pdfButtons).toHaveLength(4);

    expect(screen.getAllByRole('button', { name: /SCREENS 🖼️/i })).toHaveLength(2);
    expect(screen.getByRole('button', { name: /VIDEO 🎬/i })).toBeInTheDocument();
    const liveLinks = screen.getAllByRole('link', { name: /LIVE ↗/i });
    expect(liveLinks.map((a) => a.getAttribute('href'))).toEqual([
      'https://vocaboo-admin-uhxt.onrender.com',
      '/chromaproof/index.html'
    ]);

    const codeLinks = screen.getAllByRole('link', { name: /CODE/i });
    expect(codeLinks.map((a) => a.getAttribute('href'))).toEqual([
      'https://github.com/NicoJohnColo/Vocaboo',
      'https://github.com/NicoJohnColo/Cit-MedConnect-',
      'https://github.com/NicoJohnColo/IT342-Colo-BookBud',
      'https://github.com/NicoJohnColo/ContextSwitch',
      'https://github.com/NicoJohnColo/event-registration-qr-checkin',
      'https://github.com/NicoJohnColo/ChromaProof',
      'https://github.com/NicoJohnColo'
    ]);

    expect(screen.getByRole('link', { name: /FIGMA/i })).toHaveAttribute(
      'href',
      'https://www.figma.com/design/VFhCD1yn9Fua4shd2uVpS5/NicoJohn_Colo_UI-UX_Challenge?node-id=3-7989&t=GjLOBE7bFc9NPrl8-1'
    );
  });

  test('filters projects across all category tabs including Enterprise', () => {
    render(<Projects />);

    fireEvent.click(screen.getByRole('tab', { name: /Mobile & Web/i }));
    expect(screen.getByText('Vocaboo')).toBeInTheDocument();
    expect(screen.getByText('BookBud')).toBeInTheDocument();
    expect(screen.queryByText('CIT MedConnect+')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Front-End/i }));
    expect(screen.getByText('ContextSwitch')).toBeInTheDocument();
    expect(screen.getByText('ChromaProof')).toBeInTheDocument();
    expect(screen.queryByText('BookBud')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /UI\/UX Design/i }));
    expect(screen.getByText('Mactan Newtown 360°')).toBeInTheDocument();
    expect(screen.getByText('ChromaProof')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Enterprise/i }));
    expect(screen.getByText('Ocean Haven & ReceiVo')).toBeInTheDocument();
    expect(screen.queryByText('Mactan Newtown 360°')).not.toBeInTheDocument();
  });

  test('opens and closes mission brief modal', () => {
    render(<Projects />);

    const briefButtons = screen.getAllByRole('button', { name: /BRIEF 📖/i });
    fireEvent.click(briefButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(document.querySelector('.comic-brief-card')).toBeInTheDocument();
    expect(screen.getByText(/MISSION INTEL/i)).toBeInTheDocument();
    expect(screen.getByText(/BATTLE LOG • PROBLEM → POWER MOVE/i)).toBeInTheDocument();
    expect(screen.getByText(/HikariCP transaction pooling/i)).toBeInTheDocument();
    expect(screen.getByText(/Deepgram ASR/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /SHOWCASE PDF/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens side-quest comic brief dossiers cleanly without synthetic images or no-image placeholders', () => {
    const { container } = render(<Projects />);

    const noPreviewCards = container.querySelectorAll('.comic-project-card.no-preview');
    expect(noPreviewCards).toHaveLength(1);
    expect(noPreviewCards[0].querySelector('.comic-wireframe-frame')).toBeNull();
    expect(screen.queryByText(/no image/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Open dossier brief for Wildcat Wayfinder/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(document.querySelector('.modal-cover-thumb')).toBeNull();
    expect(document.querySelector('.modal-hero-banner.no-cover')).toBeInTheDocument();
    expect(screen.getByText(/CIT-U Campus Navigation & Safety Mobile Concept/i)).toBeInTheDocument();
    expect(screen.getByText(/SIDE QUEST #09 • UI\/UX Design/i)).toBeInTheDocument();
    expect(screen.getByText(/MISSION INTEL/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens PDF modal, steps across documents seamlessly, and closes', async () => {
    render(<Projects />);

    const pdfButtons = screen.getAllByRole('button', { name: /PDF 📄/i });
    fireEvent.click(pdfButtons[1]); // CIT MedConnect+ (6 pages)

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Page 1 / 6')).toBeInTheDocument());

    for (let i = 0; i < 5; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: /Next page/i }));
    }
    expect(screen.getByText('Page 6 / 6')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Next page/i })).toHaveTextContent('Next: BookBud ›');

    fireEvent.click(screen.getByRole('button', { name: /Next page/i }));
    await waitFor(() =>
      expect(screen.getByRole('tab', { name: 'BookBud' })).toHaveAttribute('aria-selected', 'true')
    );
    expect(screen.getByText('Page 1 / 6')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'ContextSwitch' }));
    await waitFor(() => expect(screen.getByText('Page 1 / 10')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Close PDF modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('omits removed Vocaboo screen gallery and copies direct share link from brief', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: jest.fn(() => Promise.resolve()) },
      configurable: true
    });
    const onToast = jest.fn();
    render(<Projects onToast={onToast} />);

    fireEvent.click(screen.getAllByRole('button', { name: /BRIEF 📖/i })[0]);
    expect(window.location.search).toContain('project=vocaboo');
    expect(screen.queryByText(/SCREENSHOTS & VISUAL PROOF/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /UI SCREENS/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Copy share link for Vocaboo/i }));
    await waitFor(() =>
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        expect.stringContaining('?project=vocaboo#projects')
      )
    );
    expect(onToast).toHaveBeenCalledWith('Copied direct link for Vocaboo!', 'success');

    fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens Mactan Newtown 360° UI gallery with UX case study notes and navigates screens', () => {
    render(<Projects />);

    fireEvent.click(screen.getAllByRole('button', { name: /SCREENS 🖼️/i })[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Screen 1 / 12')).toBeInTheDocument();
    expect(screen.getByText(/UX DECISION:/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /UX CASE STUDY/i }));
    expect(screen.getByRole('region', { name: /UI\/UX Case Study Notes/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /DESIGN SPECS/i }));
    expect(screen.getByRole('region', { name: /UI Design Specs/i })).toBeInTheDocument();
    expect(screen.getByText(/Coastal Navy \(#16233F\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next screen/i }));
    expect(screen.getByText('Screen 2 / 12')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Floor Plan' }));
    expect(screen.getByText('Screen 6 / 12')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close screen gallery modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('prioritizes matching projects cleanly when Role Lens changes', () => {
    const onSelectRole = jest.fn();
    const { container, rerender } = render(<Projects activeRole="all" onSelectRole={onSelectRole} />);

    let titles = Array.from(container.querySelectorAll('.project-card-title')).map((el) => el.textContent);
    expect(titles[0]).toBe('Vocaboo');

    rerender(<Projects activeRole="uiux" onSelectRole={onSelectRole} />);
    titles = Array.from(container.querySelectorAll('.project-card-title')).map((el) => el.textContent);
    expect(titles[0]).toBe('ChromaProof');
    expect(titles[1]).toBe('Mactan Newtown 360°');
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
