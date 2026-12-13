import { IDENTITY } from './profile';

/**
 * Recruiter/hiring-lens presets tailoring Hero framing and Project ordering
 * cleanly to Nico's three primary career tracks without duplicating data.
 */
export const ROLE_LENSES = [
  {
    id: 'all',
    label: 'ALL TRACKS',
    shortLabel: 'ALL',
    heroSubtitle: IDENTITY.heroSubtitle,
    summaryNote: 'Balanced overview spanning UI/UX systems, Agile PM delivery, and full-stack architecture.',
    prioritySlugs: []
  },
  {
    id: 'uiux',
    label: 'UI/UX & FRONTEND',
    shortLabel: 'UI/UX',
    heroSubtitle: 'UI/UX DESIGNER • DESIGN SYSTEMS • FRONTEND ENGINEER',
    summaryNote: 'Prioritizing Figma Auto Layout flows, OKLCH/WCAG accessibility tooling, and tactile interactive web UI.',
    prioritySlugs: ['chromaproof', 'mactan-newtown', 'contextswitch', 'vocaboo']
  },
  {
    id: 'pm',
    label: 'AGILE PM / LEAD',
    shortLabel: 'AGILE PM',
    heroSubtitle: 'PROJECT MANAGER • AGILE SCRUM DELIVERY • QA GOVERNANCE',
    summaryNote: 'Prioritizing IEEE SPMP planning, N=53 field usability validation, 79/79 QA sign-off, and cross-functional team delivery.',
    prioritySlugs: ['vocaboo', 'cit-medconnect', 'eventregister', 'ocean-haven-receivo']
  },
  {
    id: 'fullstack',
    label: 'FULL-STACK ENG',
    shortLabel: 'FULL-STACK',
    heroSubtitle: 'FULL-STACK ENGINEER • REACT 19 • SPRING BOOT & SQL',
    summaryNote: 'Prioritizing Java Spring Boot APIs, PostgreSQL concurrency locks, Kotlin/Flutter mobile clients & ServiceNow.',
    prioritySlugs: ['vocaboo', 'eventregister', 'bookbud', 'cit-medconnect', 'ocean-haven-receivo']
  }
];

export function getRoleLens(roleId) {
  const key = String(roleId || 'all').trim().toLowerCase();
  return ROLE_LENSES.find((lens) => lens.id === key) || ROLE_LENSES[0];
}

export function prioritizeProjectsByRole(projects, roleId) {
  const lens = getRoleLens(roleId);
  if (!lens.prioritySlugs.length) return projects;

  const rank = new Map(lens.prioritySlugs.map((slug, idx) => [slug, idx]));
  return [...projects].sort((a, b) => {
    const ra = rank.has(a.slug) ? rank.get(a.slug) : Number.MAX_SAFE_INTEGER;
    const rb = rank.has(b.slug) ? rank.get(b.slug) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return a.id - b.id;
  });
}
