import React from 'react';
import { LANGUAGE_COLORS } from './githubFallback';
import { RepoIcon, StarIcon, ForkIcon } from '../../shared/components/Icons';

/**
 * Memoized pinned repository card.
 */
const RepoCard = ({ repo }) => (
  <div className="gh-repo-card">
    <div className="gh-repo-card-top">
      <div className="gh-repo-title-wrap">
        <RepoIcon />
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-repo-name"
        >
          {repo.name}
        </a>
      </div>
      <span className="gh-public-badge">Public</span>
    </div>

    <p className="gh-repo-desc">{repo.description}</p>

    <div className="gh-repo-meta">
      <div className="gh-meta-lang">
        <span
          className="gh-lang-dot"
          style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#8b949e' }}
        />
        <span className="gh-lang-name">{repo.language}</span>
      </div>

      <a
        href={`${repo.html_url}/stargazers`}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-meta-metric"
      >
        <StarIcon />
        <span>{repo.stargazers_count}</span>
      </a>

      <a
        href={`${repo.html_url}/forks`}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-meta-metric"
      >
        <ForkIcon />
        <span>{repo.forks_count}</span>
      </a>
    </div>
  </div>
);

export default React.memo(RepoCard);
