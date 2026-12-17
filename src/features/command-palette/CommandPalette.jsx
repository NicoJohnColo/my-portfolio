import React, { useState, useEffect, useRef, useMemo } from 'react';
import ComicModal from '../../shared/components/ComicModal';
import { PROJECTS_DATA, ADDITIONAL_MISSIONS } from '../../sections/projects/projectsData';
import { IDENTITY } from '../../data/profile';
import { copyToClipboard } from '../../shared/hooks/useToast';
import { playComicZap } from '../../shared/utils/comicSfx';

const SECTION_COMMANDS = [
  { id: 'sec-home', group: 'CHAPTERS', label: 'Home & Hero Overview', hint: '01', target: 'home' },
  { id: 'sec-about', group: 'CHAPTERS', label: 'Origin Story, OJT & Milestones', hint: '02', target: 'about' },
  { id: 'sec-projects', group: 'CHAPTERS', label: 'Featured Missions & Case Studies', hint: '03', target: 'projects' },
  { id: 'sec-github', group: 'CHAPTERS', label: 'GitHub Repos & Activity Heatmap', hint: '04', target: 'github' },
  { id: 'sec-certs', group: 'CHAPTERS', label: 'ICDTE Japan Award & Badges', hint: '05', target: 'certificates' },
  { id: 'sec-faq', group: 'CHAPTERS', label: 'Frequently Asked Questions', hint: '06', target: 'faq' },
  { id: 'sec-contacts', group: 'CHAPTERS', label: 'Contact & Dispatch Terminal', hint: '07', target: 'contacts' }
];

/**
 * Interactive Ctrl+K / Cmd+K quick-command overlay to jump chapters,
 * inspect project briefs, preview resume, toggle NICO-BOT, or copy contact info.
 */
const CommandPalette = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenProject,
  onOpenResume,
  onOpenChat,
  sfxEnabled,
  onToggleSfx,
  isDark,
  onToggleTheme,
  onToast
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      {
        id: 'act-resume',
        group: 'ACTIONS',
        label: 'Preview Resume PDF Inline',
        hint: 'PDF',
        keywords: 'cv download resume pdf ojt',
        run: () => onOpenResume()
      },
      {
        id: 'act-bot',
        group: 'ACTIONS',
        label: 'Ask NICO-BOT AI Assistant',
        hint: 'CHAT',
        keywords: 'ai chatbot question help assistant',
        run: () => onOpenChat()
      },
      {
        id: 'act-copy-email',
        group: 'ACTIONS',
        label: `Copy Email (${IDENTITY.email})`,
        hint: 'COPY',
        keywords: 'email mail contact copy gmail',
        run: async () => {
          await copyToClipboard(IDENTITY.email);
          playComicZap();
          onToast('Email copied to clipboard!', 'success');
        }
      },
      {
        id: 'act-copy-phone',
        group: 'ACTIONS',
        label: `Copy Phone (${IDENTITY.phone})`,
        hint: 'COPY',
        keywords: 'phone mobile call copy number',
        run: async () => {
          await copyToClipboard(IDENTITY.phone);
          playComicZap();
          onToast('Phone number copied!', 'success');
        }
      },
      ...(onToggleTheme
        ? [
            {
              id: 'act-toggle-theme',
              group: 'ACTIONS',
              label: `Switch to ${isDark ? 'Day Mode (Light Paper)' : 'Night Mode (Dark Ink)'}`,
              hint: isDark ? 'DAY' : 'NIGHT',
              keywords: 'theme dark night light mode appearance color',
              run: () => onToggleTheme()
            }
          ]
        : []),
      ...(onToggleSfx
        ? [
            {
              id: 'act-toggle-sfx',
              group: 'ACTIONS',
              label: `Toggle Comic Sound Effects (${sfxEnabled ? 'ON' : 'MUTED'})`,
              hint: sfxEnabled ? 'ON' : 'OFF',
              keywords: 'sound audio sfx comic flip mute unmute volume',
              run: () => onToggleSfx()
            }
          ]
        : []),
      {
        id: 'act-github',
        group: 'LINKS',
        label: 'Open GitHub Profile',
        hint: '↗',
        keywords: 'github code repos profile',
        run: () => window.open(IDENTITY.githubUrl, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-linkedin',
        group: 'LINKS',
        label: 'Open LinkedIn Profile',
        hint: '↗',
        keywords: 'linkedin network profile',
        run: () => window.open(IDENTITY.linkedinUrl, '_blank', 'noopener,noreferrer')
      },
      ...SECTION_COMMANDS.map((sec) => ({
        ...sec,
        keywords: `${sec.label} section chapter ${sec.target}`,
        run: () => onNavigate(sec.target)
      })),
      ...[...PROJECTS_DATA, ...ADDITIONAL_MISSIONS].map((proj) => ({
        id: `proj-${proj.id}`,
        group: 'PROJECTS',
        label: `${proj.title} — ${proj.category}`,
        hint: 'BRIEF',
        keywords: `${proj.title} ${proj.tagline} ${proj.role || ''} ${proj.cardTech.join(' ')}`,
        run: () => onOpenProject(proj.id)
      }))
    ],
    [isDark, onNavigate, onOpenChat, onOpenProject, onOpenResume, onToast, onToggleSfx, onToggleTheme, sfxEnabled]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.keywords && cmd.keywords.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    setQuery('');
    setActiveIdx(0);
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 40);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!isOpen) return null;

  const execute = (cmd) => {
    if (!cmd) return;
    onClose();
    Promise.resolve(cmd.run()).catch(() => {});
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((idx) => (filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      execute(filtered[activeIdx]);
    }
  };

  return (
    <ComicModal onClose={onClose} titleId="cmd-palette-title" cardClassName="cmd-palette-card">
      <div className="cmd-palette-header">
        <span id="cmd-palette-title" className="cmd-palette-title">
          QUICK COMMANDS
        </span>
        <div className="cmd-palette-header-right">
          <span className="cmd-kbd-hint">ESC</span>
          <button
            type="button"
            className="comic-modal-close"
            onClick={onClose}
            aria-label="Close command palette"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="cmd-search-wrap" onKeyDown={handleKeyDown}>
        <input
          ref={inputRef}
          type="text"
          className="cmd-search-input"
          placeholder="Search chapters, Vocaboo, ChromaProof, Resume, Copy Email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search quick commands"
        />
      </div>

      <ul className="cmd-results-list" role="listbox" aria-label="Quick command results">
        {filtered.length === 0 ? (
          <li className="cmd-empty-row">No matching commands found.</li>
        ) : (
          filtered.map((cmd, idx) => (
            <li key={cmd.id}>
              <button
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`cmd-result-btn ${idx === activeIdx ? 'is-selected' : ''}`}
                onClick={() => execute(cmd)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <span className="cmd-result-group">{cmd.group}</span>
                <span className="cmd-result-label">{cmd.label}</span>
                <span className="cmd-result-hint">{cmd.hint}</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </ComicModal>
  );
};

export default React.memo(CommandPalette);
