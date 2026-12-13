export const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  Python: '#3572A5',
  Shell: '#89e051',
  Vue: '#41b883',
  Other: '#8b949e'
};

export const ALL_REPOS_LABEL = 'ALL REPOS';

export const FALLBACK_REPOS = [
  {
    id: 1,
    name: 'my-portfolio',
    description:
      'Personal creative developer portfolio built with React 19, comic-book split UI, and interactive PDF project showcases.',
    language: 'JavaScript',
    stargazers_count: 3,
    forks_count: 1,
    html_url: 'https://github.com/NicoJohnColo/my-portfolio',
    is_fork: false
  },
  {
    id: 2,
    name: 'agile-project-tracker',
    description:
      'Sprint planning and project milestone tracking dashboard for cross-functional development teams.',
    language: 'TypeScript',
    stargazers_count: 2,
    forks_count: 0,
    html_url: 'https://github.com/NicoJohnColo',
    is_fork: false
  },
  {
    id: 3,
    name: 'fullstack-spring-api',
    description:
      'Enterprise RESTful backend microservice engineered with Java Spring Boot, PostgreSQL, and JWT role-based security.',
    language: 'Java',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/NicoJohnColo',
    is_fork: false
  },
  {
    id: 4,
    name: 'django-data-pipeline',
    description:
      'Automated data extraction and workflow pipeline with Python Django REST framework and relational database schema.',
    language: 'Python',
    stargazers_count: 2,
    forks_count: 0,
    html_url: 'https://github.com/NicoJohnColo',
    is_fork: false
  }
];

export const FALLBACK_USER = {
  login: 'NicoJohnColo',
  name: 'Nico John Colo',
  avatar_url: '/nicohome.png',
  bio: 'Full-Stack Developer • UI/UX Specialist • Project Manager',
  public_repos: 12,
  followers: 8,
  following: 14,
  html_url: 'https://github.com/NicoJohnColo',
  location: 'Cebu, Philippines'
};

export const FALLBACK_EVENTS = [
  {
    id: 'fb-1',
    type: 'PushEvent',
    repo: 'NicoJohnColo/my-portfolio',
    branch: 'main',
    summary: 'Refactored architecture, added NICO-BOT & contact APIs, showcase covers, and 9-angle sprite tracker',
    url: 'https://github.com/NicoJohnColo/my-portfolio',
    createdAt: '2026-12-12T16:53:00Z'
  },
  {
    id: 'fb-2',
    type: 'PushEvent',
    repo: 'NicoJohnColo/ChromaProof',
    branch: 'main',
    summary: 'Built OKLCH perceptual theme studio with WCAG/APCA checks & Smart Fix Lightness',
    url: 'https://github.com/NicoJohnColo/ChromaProof',
    createdAt: '2026-12-10T10:15:00Z'
  },
  {
    id: 'fb-3',
    type: 'PushEvent',
    repo: 'NicoJohnColo/Vocaboo',
    branch: 'deploymentV2.0',
    summary: 'Tuned HikariCP transaction pooler & @EntityGraph queries cleanly ahead of 79/79 QA sign-off',
    url: 'https://github.com/NicoJohnColo/Vocaboo',
    createdAt: '2026-12-07T08:40:00Z'
  }
];

export const generateContributionCalendar = () => {
  const weeks = [];
  const daysOfWeek = 7;
  const totalWeeks = 52;
  const now = new Date();

  const pattern = [
    0, 1, 2, 0, 3, 4, 1, 0, 0, 2, 3, 1, 0, 2, 4, 3, 1, 0, 0, 1,
    2, 3, 0, 4, 5, 2, 0, 1, 3, 2, 0, 0, 1, 4, 3, 2, 0, 1, 2, 5,
    3, 0, 2, 4, 1, 0, 3, 2, 4, 1, 0, 2, 3, 0, 1, 4, 2, 0, 1, 3
  ];

  let totalCount = 0;
  let dayCounter = 0;

  for (let w = 0; w < totalWeeks; w++) {
    const days = [];
    for (let d = 0; d < daysOfWeek; d++) {
      const daysAgo = (totalWeeks - 1 - w) * 7 + (daysOfWeek - 1 - d);
      const date = new Date(now);
      date.setDate(date.getDate() - daysAgo);

      const isWeekend = d === 0 || d === 6;
      let rawCount = pattern[(dayCounter + w * 2 + d) % pattern.length];
      if (isWeekend && rawCount > 2) rawCount -= 1;
      if (daysAgo < 14) rawCount = (rawCount + 1) % 5;

      let level = 0;
      if (rawCount > 0) {
        if (rawCount <= 2) level = 1;
        else if (rawCount <= 4) level = 2;
        else if (rawCount <= 6) level = 3;
        else level = 4;
      }

      totalCount += rawCount;
      days.push({
        date: date.toISOString().split('T')[0],
        count: rawCount,
        level,
        dayOfWeek: d
      });
      dayCounter++;
    }
    weeks.push(days);
  }

  return { weeks, totalCount };
};
