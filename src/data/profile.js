/**
 * Single source of truth for Nico John G. Colo's identity,
 * direct contact channels, and public profile links.
 */
export const IDENTITY = {
  fullName: 'Nico John G. Colo',
  displayName: 'NICO JOHN COLO',
  shortName: 'Nico John Colo',
  roleLine: 'Full-Stack Developer • UI/UX Specialist • Project Manager',
  heroSubtitle: 'FULL-STACK DEVELOPER • UI/UX SPECIALIST • PROJECT MANAGER',
  location: 'Cebu City, Central Visayas, Philippines',
  shortLocation: 'CEBU, PHILIPPINES',
  contactsLocation: 'Cebu, Central Visayas, Philippines',
  email: 'nicojohncolo26@gmail.com',
  emailHref: 'mailto:nicojohncolo26@gmail.com',
  phone: '+63 946 708 9631',
  phoneHref: 'tel:+639467089631',
  resumeUrl: '/resume.pdf',
  githubHandle: 'NicoJohnColo',
  githubUrl: 'https://github.com/NicoJohnColo',
  linkedinUrl: 'https://www.linkedin.com/in/nico-john-colo-694b1a3a3/',
  instagramUrl: 'https://www.instagram.com/niconhoj'
};

export const SOCIAL_PROFILES = [
  {
    id: 'github',
    label: 'GitHub',
    shortLabel: 'GITHUB',
    href: IDENTITY.githubUrl,
    ariaLabel: 'GitHub Profile'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    shortLabel: 'LINKEDIN',
    href: IDENTITY.linkedinUrl,
    ariaLabel: 'LinkedIn Profile'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    shortLabel: 'INSTAGRAM',
    href: IDENTITY.instagramUrl,
    ariaLabel: 'Instagram Profile',
    className: 'instagram'
  },
  {
    id: 'resume',
    label: 'Resume PDF',
    shortLabel: 'RESUME',
    href: IDENTITY.resumeUrl,
    ariaLabel: 'View or download resume PDF'
  }
];
