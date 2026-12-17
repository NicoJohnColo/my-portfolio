import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './GithubActivity.css';
import SectionHeader from '../../shared/components/SectionHeader';
import FilterTabBar from '../../shared/components/FilterTabBar';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';
import { OctocatIcon, PinIcon } from '../../shared/components/Icons';
import ContributionHeatmap from './ContributionHeatmap';
import RepoCard from './RepoCard';
import { IDENTITY } from '../../data/profile';
import {
  ALL_REPOS_LABEL,
  FALLBACK_EVENTS,
  FALLBACK_REPOS,
  FALLBACK_USER,
  generateContributionCalendar
} from './githubFallback';

const GH_CACHE_KEY = 'gh_activity_cache_v2';
const GH_CACHE_TTL_MS = 10 * 60 * 1000;

const readCachedGithub = () => {
  try {
    const raw = sessionStorage.getItem(GH_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.ts > GH_CACHE_TTL_MS) return null;
    return parsed;
  } catch (e) {
    return null;
  }
};

const writeCachedGithub = (user, repos, events, eventsSource) => {
  try {
    sessionStorage.setItem(
      GH_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), user, repos, events, eventsSource })
    );
  } catch (e) {}
};

function formatRelativeDate(isoDate) {
  if (!isoDate) return '';
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) return '';
  return isoDate.slice(0, 10);
}

const GithubActivity = () => {
  const cardSpot = useCardSpotlight(true);
  const cached = useMemo(() => readCachedGithub(), []);
  const [user, setUser] = useState(() => cached?.user || FALLBACK_USER);
  const [repos, setRepos] = useState(() => cached?.repos || FALLBACK_REPOS);
  const [events, setEvents] = useState(() => cached?.events || FALLBACK_EVENTS);
  const [eventsSource, setEventsSource] = useState(() => cached?.eventsSource || 'snapshot');
  const [tooltip, setTooltip] = useState(null);
  const [activeFilter, setActiveFilter] = useState(ALL_REPOS_LABEL);

  // Pre-calculated 52-week calendar
  const calendarData = useMemo(() => generateContributionCalendar(), []);

  // Filter tabs: ALL REPOS + each unique language
  const filterTabs = useMemo(
    () => [ALL_REPOS_LABEL, ...Array.from(new Set(repos.map((r) => r.language)))],
    [repos]
  );

  const currentFilter = filterTabs.includes(activeFilter) ? activeFilter : ALL_REPOS_LABEL;

  const filteredRepos = useMemo(
    () => (currentFilter === ALL_REPOS_LABEL ? repos : repos.filter((r) => r.language === currentFilter)),
    [repos, currentFilter]
  );

  const handleLeaveDay = useCallback(() => setTooltip(null), []);

  // Parallel GitHub API fetch with AbortController & sessionStorage cache
  useEffect(() => {
    if (cached) return undefined;

    const controller = new AbortController();
    const { signal } = controller;

    const fetchGithubData = async () => {
      try {
        const handle = IDENTITY.githubHandle;
        const [userRes, reposRes, telemetryRes] = await Promise.all([
          fetch(`https://api.github.com/users/${handle}`, { signal }),
          fetch(`https://api.github.com/users/${handle}/repos?sort=pushed&per_page=6`, { signal }),
          fetch(`/api/github?user=${encodeURIComponent(handle)}`, { signal }).catch(() => null)
        ]);

        let nextUser = FALLBACK_USER;
        let nextRepos = FALLBACK_REPOS;
        let nextEvents = FALLBACK_EVENTS;
        let nextEventsSource = 'snapshot';

        if (userRes.ok) {
          const userData = await userRes.json();
          nextUser = {
            login: userData.login || FALLBACK_USER.login,
            name: userData.name || FALLBACK_USER.name,
            avatar_url: userData.avatar_url || FALLBACK_USER.avatar_url,
            bio: userData.bio || FALLBACK_USER.bio,
            public_repos: userData.public_repos ?? FALLBACK_USER.public_repos,
            followers: userData.followers ?? FALLBACK_USER.followers,
            following: userData.following ?? FALLBACK_USER.following,
            html_url: userData.html_url || FALLBACK_USER.html_url,
            location: userData.location || FALLBACK_USER.location
          };
          setUser(nextUser);
        }

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData) && reposData.length > 0) {
            const formatted = reposData
              .filter((r) => !r.fork)
              .slice(0, 4)
              .map((r) => ({
                id: r.id,
                name: r.name,
                description:
                  r.description || 'Repository codebase for web applications and engineering projects.',
                language: r.language || 'JavaScript',
                stargazers_count: r.stargazers_count,
                forks_count: r.forks_count,
                html_url: r.html_url,
                is_fork: r.fork
              }));

            if (formatted.length > 0) {
              nextRepos = formatted;
              setRepos(formatted);
            }
          }
        }

        if (telemetryRes && telemetryRes.ok) {
          const telemetryData = await telemetryRes.json();
          if (Array.isArray(telemetryData?.events) && telemetryData.events.length > 0) {
            nextEvents = telemetryData.events.slice(0, 3);
            nextEventsSource = telemetryData.source === 'live' ? 'live' : 'snapshot';
            setEvents(nextEvents);
            setEventsSource(nextEventsSource);
          }
        }

        if (userRes.ok || reposRes.ok || (telemetryRes && telemetryRes.ok)) {
          writeCachedGithub(nextUser, nextRepos, nextEvents, nextEventsSource);
        }
      } catch (err) {
        // Quiet fallback to offline mock
      }
    };

    fetchGithubData();

    return () => controller.abort();
  }, [cached]);

  return (
    <div className="comic-github-section">
      {/* Background Halftone Dots & Chromatic Wash */}
      <div className="comic-github-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="github-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="github" />
      </div>

      <div className="comic-github-container">
        <SectionHeader
          issue="CHAPTER 04"
          rule="OPEN SOURCE • CODE ARCHIVES"
          title="GITHUB REPOS &"
          highlight="ACTIVITY"
          subtitle="REAL-WORLD CODEBASE COMMITS, PINNED REPOSITORIES & CONTRIBUTION HEATMAP"
        >
          <FilterTabBar
            items={filterTabs}
            activeItem={currentFilter}
            ariaLabel="Filter repositories by language"
            onSelect={setActiveFilter}
          />
        </SectionHeader>

        <Reveal>
          <div
            ref={cardSpot.ref}
            className="gh-real-card-wrapper has-spotlight"
            {...cardSpot.spotlightProps}
          >
          {/* GitHub Header / Identity Strip */}
          <div className="gh-real-header">
            <div className="gh-identity-left">
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-avatar-link"
                title="View GitHub Profile"
              >
                <img
                  src={user.avatar_url}
                  alt={user.name}
                  className="gh-user-avatar"
                  width="42"
                  height="42"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.src = '/nicohome.png';
                  }}
                />
              </a>

              <div className="gh-user-details">
                <div className="gh-name-row">
                  <h3 className="gh-user-fullname">{user.name}</h3>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gh-user-login"
                  >
                    @{user.login}
                  </a>
                </div>
                <p className="gh-user-bio">{user.bio}</p>
              </div>
            </div>

            <div className="gh-identity-actions">
              <div className="gh-stat-pills">
                <span className="gh-stat-item">
                  <strong>{user.public_repos}</strong> repos
                </span>
                <span className="gh-stat-item">
                  <strong>{user.followers}</strong> followers
                </span>
                <span className="gh-stat-item">
                  <strong>{user.following}</strong> following
                </span>
              </div>

              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-btn-follow"
              >
                <OctocatIcon />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>

          <ContributionHeatmap
            calendarData={calendarData}
            onHoverDay={setTooltip}
            onLeaveDay={handleLeaveDay}
          />

          <div className="gh-events-strip" aria-label="Recent repository pushes">
            <div className="gh-events-header">
              <span className="gh-pinned-title">Recent Push Telemetry</span>
              <span className={`gh-events-badge ${eventsSource === 'live' ? 'is-live' : ''}`}>
                {eventsSource === 'live' ? 'LIVE API' : 'SNAPSHOT'}
              </span>
            </div>
            <div className="gh-events-list">
              {events.map((ev) => (
                <a
                  key={ev.id}
                  href={ev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-event-row"
                >
                  <span className="gh-event-repo">
                    {ev.repo.replace(`${IDENTITY.githubHandle}/`, '')}
                  </span>
                  <span className="gh-event-branch">{ev.branch}</span>
                  <span className="gh-event-summary">{ev.summary}</span>
                  {ev.createdAt && (
                    <span className="gh-event-date">{formatRelativeDate(ev.createdAt)}</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="gh-pinned-section">
            <div className="gh-pinned-header">
              <span className="gh-pinned-title">
                <PinIcon />
                Pinned Repositories
              </span>
              <a
                href={`https://github.com/${user.login}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-view-all-link"
              >
                View all repositories &rarr;
              </a>
            </div>

            <div className="gh-pinned-grid">
              {filteredRepos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
          </div>
          </div>
        </Reveal>

        {tooltip && (
          <div
            className="gh-real-tooltip"
            style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
          >
            {tooltip.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(GithubActivity);
