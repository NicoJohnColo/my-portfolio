import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import GithubActivity from './GithubActivity';

describe('GithubActivity section', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('fetches live GitHub profile, repos, and /api/github push telemetry', async () => {
    global.fetch = jest.fn((url) => {
      if (String(url).includes('/api/github')) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            source: 'live',
            events: [
              {
                id: 'live-1',
                type: 'PushEvent',
                repo: 'NicoJohnColo/my-portfolio',
                branch: 'main',
                summary: 'Added Role Lens and WebP media optimization',
                url: 'https://github.com/NicoJohnColo/my-portfolio',
                createdAt: '2026-12-13T03:00:00Z'
              }
            ]
          })
        });
      }
      if (String(url).includes('/repos')) {
        return Promise.resolve({
          ok: true,
          json: async () => [
            {
              id: 99,
              name: 'Vocaboo',
              description: 'Cebuano-to-English adaptive learning platform',
              language: 'Java',
              stargazers_count: 5,
              forks_count: 1,
              html_url: 'https://github.com/NicoJohnColo/Vocaboo',
              fork: false
            }
          ]
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({
          login: 'NicoJohnColo',
          name: 'Nico John Colo',
          avatar_url: '/nicohome.png',
          bio: 'Developer',
          public_repos: 18,
          followers: 12,
          following: 14,
          html_url: 'https://github.com/NicoJohnColo'
        })
      });
    });

    const { container } = render(<GithubActivity />);

    await waitFor(() => expect(screen.getByText('LIVE API')).toBeInTheDocument());
    expect(screen.getByText('Added Role Lens and WebP media optimization')).toBeInTheDocument();
    expect(within(container.querySelector('.gh-pinned-grid')).getByText('Vocaboo')).toBeInTheDocument();
  });

  test('falls back cleanly and filters repositories by language tab', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('network down')));
    const { container } = render(<GithubActivity />);
    const pinnedGrid = container.querySelector('.gh-pinned-grid');

    expect(screen.getByText('SNAPSHOT')).toBeInTheDocument();
    expect(within(pinnedGrid).getByText('my-portfolio')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /★ Java$/i }));
    expect(within(pinnedGrid).getByText('fullstack-spring-api')).toBeInTheDocument();
    expect(within(pinnedGrid).queryByText('my-portfolio')).not.toBeInTheDocument();
  });
});
