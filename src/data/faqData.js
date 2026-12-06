// ============================================================
// SINGLE SOURCE OF TRUTH for the FAQ section AND the chatbot.
// Edit answers here and both update automatically.
//
// Action types (rendered as buttons under an answer):
//   { label, type: 'nav',  target: 'projects' }   -> scrolls to a section
//   { label, type: 'link', target: 'https://...' } -> opens a link / mailto
// ============================================================

export const BOT_NAME = 'NICO-BOT';

export const CONTACT_EMAIL = 'nicojohncolo26@gmail.com';
export const RESUME_URL = '/resume.pdf';

// Questions shown in the FAQ section (and searchable by the chatbot)
export const FAQ_ITEMS = [
  {
    id: 'who',
    category: 'ABOUT',
    icon: '🦸',
    question: 'Who is Nico John Colo?',
    answer:
      "I'm Nico John G. Colo, a 4th-year BSIT developer, UI designer, and Scrum Master from CIT-U. I also led the Vocaboo research to Okayama, Japan, earning Best Presenter (Paper DE5016, indexed) at ICDTE 2026.",
    keywords: ['who', 'about', 'yourself', 'introduce', 'introduction', 'background', 'bio', 'tell me about', 'vocaboo', 'japan', 'okayama', 'indexed'],
    actions: [
      { label: 'READ MY STORY', type: 'nav', target: 'about' },
      { label: 'VIEW ICDTE AWARD', type: 'nav', target: 'certificates' }
    ],
    quick: 'Who is Nico?'
  },
  {
    id: 'stack',
    category: 'SKILLS',
    icon: '⚡',
    question: 'What is your tech stack?',
    answer:
      'Front-end: React JS/19, TypeScript, JavaScript, Flutter, and Figma UI/UX. Back-end & APIs: Java Spring Boot, Python & Django, RESTful APIs, ServiceNow. Data & QA: PostgreSQL, MySQL/SQL, Software Testing & QA, and AI Tools & Prompt Engineering.',
    keywords: ['tech', 'stack', 'skills', 'skill', 'technologies', 'technology', 'tools', 'languages', 'language', 'react', 'java', 'python', 'django', 'spring', 'typescript', 'javascript', 'framework', 'frameworks', 'database', 'flutter', 'qa', 'know'],
    actions: [{ label: 'SEE MY ARSENAL', type: 'nav', target: 'about' }],
    quick: 'Tech stack'
  },
  {
    id: 'hire',
    category: 'HIRING',
    icon: '💼',
    question: 'Are you available for hire?',
    answer:
      "Yes! I'm currently available for hire and collaboration, including internships, junior roles and project-based work. The best way to start is to send me a message or grab my resume.",
    keywords: ['hire', 'hiring', 'available', 'availability', 'open to work', 'job', 'jobs', 'employ', 'employment', 'work with you', 'recruit', 'recruiter', 'internship', 'intern', 'opportunity', 'position', 'role'],
    actions: [
      { label: 'CONTACT NICO', type: 'nav', target: 'contacts' },
      { label: 'RESUME', type: 'link', target: RESUME_URL }
    ],
    quick: 'Hire Nico'
  },
  {
    id: 'freelance',
    category: 'HIRING',
    icon: '🚀',
    question: 'Do you take freelance or contract projects?',
    answer:
      "Absolutely. I'm open to freelance builds, contracts and collaborations: web apps, UI implementation from Figma, and full-stack features. Tell me about your idea, timeline and goals, and I'll let you know how I can help.",
    keywords: ['freelance', 'freelancer', 'contract', 'contracts', 'commission', 'gig', 'client', 'clients', 'collaborate', 'collaboration', 'rate', 'rates', 'price', 'pricing', 'cost', 'quote', 'budget', 'startup'],
    actions: [{ label: 'START A PROJECT', type: 'nav', target: 'contacts' }],
    quick: null
  },
  {
    id: 'services',
    category: 'SKILLS',
    icon: '🛠️',
    question: 'What can you build for me?',
    answer:
      'I can help with responsive websites and web apps, pixel-perfect UI built from Figma mockups, REST APIs and database-backed back-ends, plus Agile/Scrum project management to keep delivery on track.',
    keywords: ['build', 'make', 'services', 'service', 'offer', 'do you do', 'what can you', 'website', 'web app', 'app', 'ui', 'ux', 'design', 'figma', 'scrum', 'agile', 'project management', 'manager'],
    actions: [{ label: 'VIEW PROJECTS', type: 'nav', target: 'projects' }],
    quick: null
  },
  {
    id: 'location',
    category: 'ABOUT',
    icon: '📍',
    question: 'Where are you based?',
    answer:
      "I'm based in Cebu, Central Visayas, Philippines 📍 and I'm happy to collaborate with teams and clients remotely.",
    keywords: ['where', 'location', 'based', 'live', 'from', 'city', 'country', 'philippines', 'cebu', 'remote', 'timezone', 'time zone'],
    actions: [],
    quick: null
  },
  {
    id: 'education',
    category: 'ABOUT',
    icon: '🎓',
    question: 'What is your educational background?',
    answer:
      "I'm a 4th-year BSIT student (2023–2027) at Cebu Institute of Technology – University (CIT-U), Dean's List (2025) honoree, and Best Presenter at ICDTE 2026.",
    keywords: ['education', 'educational', 'school', 'university', 'college', 'study', 'studying', 'student', 'degree', 'bsit', 'course', 'graduate', 'graduation', 'cit', 'dean', 'icdte', 'award'],
    actions: [{ label: 'CERTIFICATES', type: 'nav', target: 'certificates' }],
    quick: null
  },
  {
    id: 'contact',
    category: 'CONTACT',
    icon: '📧',
    question: 'How can I contact you?',
    answer:
      `Email me at ${CONTACT_EMAIL}, call/text +63 946 708 9631, or use the contact form. I aim to reply within 24 hours. You can also connect via GitHub, LinkedIn, or Instagram.`,
    keywords: ['contact', 'email', 'mail', 'phone', 'mobile', 'number', 'call', 'reach', 'message', 'touch', 'talk', 'connect', 'linkedin', 'instagram', 'social', 'socials', 'dm', 'respond', 'reply', 'response'],
    actions: [
      { label: 'OPEN CONTACT FORM', type: 'nav', target: 'contacts' },
      { label: 'EMAIL ME', type: 'link', target: `mailto:${CONTACT_EMAIL}` }
    ],
    quick: 'Contact'
  },
  {
    id: 'resume',
    category: 'HIRING',
    icon: '📄',
    question: 'Where can I download your resume?',
    answer:
      'You can grab my resume right here. It has my education, skills and experience in one page.',
    keywords: ['resume', 'cv', 'curriculum', 'vitae', 'download', 'pdf'],
    actions: [{ label: 'DOWNLOAD RESUME 📄', type: 'link', target: RESUME_URL }],
    quick: 'Resume'
  }
];

// Extra chat-only intents (not shown in the FAQ section)
const CHAT_EXTRAS = [
  {
    id: 'greeting',
    answer: `Hey there! 👋 I'm ${BOT_NAME}, Nico's sidekick. Ask me anything about his skills, projects or availability!`,
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'howdy', 'good morning', 'good afternoon', 'good evening', 'greetings'],
    actions: []
  },
  {
    id: 'thanks',
    answer: 'Anytime! 💥 If you need anything else, I am right here. You can also message Nico directly.',
    keywords: ['thanks', 'thank', 'thx', 'ty', 'awesome', 'cool', 'great', 'nice'],
    actions: [{ label: 'CONTACT NICO', type: 'nav', target: 'contacts' }]
  },
  {
    id: 'bye',
    answer: 'See you around, hero! 🦸 Come back any time.',
    keywords: ['bye', 'goodbye', 'later', 'cya', 'see you'],
    actions: []
  },
  {
    id: 'projects',
    answer: "Nico's featured work lives in the Projects chapter — CIT MedConnect+, BookBud, ContextSwitch, Mactan Newtown 360°, and EventRegister (live QR check-in app with a full video walkthrough). Take a look!",
    keywords: ['project', 'projects', 'portfolio', 'work', 'works', 'demo', 'demos', 'showcase', 'built', 'case study', 'examples', 'medconnect', 'bookbud', 'contextswitch', 'figma', 'redesign', 'mactan', 'challenge', 'event', 'eventregister', 'qr', 'video'],
    actions: [{ label: 'VIEW PROJECTS', type: 'nav', target: 'projects' }],
    quick: 'Projects'
  },
  {
    id: 'certificates',
    answer:
      'Top honor: Certificate of Best Presentation at ICDTE 2026 in Okayama, Japan for our indexed Vocaboo paper (DE5016), plus verified credentials from AWS Academy, PMI, IBM, Cisco, and Canva in the Badges chapter!',
    keywords: ['certificate', 'certificates', 'certification', 'certifications', 'certified', 'achievement', 'achievements', 'award', 'awards', 'credentials', 'icdte', 'japan', 'okayama', 'indexed', 'vocaboo', 'best presenter', 'de5016'],
    actions: [
      { label: 'VIEW CERTIFICATES', type: 'nav', target: 'certificates' },
      { label: 'ICDTE CERTIFICATE ↗', type: 'link', target: '/pdfs/ICDTE_2026_Certificate.pdf' }
    ]
  },
  {
    id: 'github',
    answer: 'You can see my live coding activity in the GitHub chapter, or visit my profile directly.',
    keywords: ['github', 'git', 'repo', 'repos', 'repository', 'repositories', 'commits', 'commit', 'activity', 'code', 'source'],
    actions: [
      { label: 'GITHUB ACTIVITY', type: 'nav', target: 'github' },
      { label: 'GITHUB PROFILE ↗', type: 'link', target: 'https://github.com/NicoJohnColo' }
    ]
  }
];

export const GREETING_MESSAGE = {
  text: `Hey there! 👋 I'm ${BOT_NAME}, Nico's sidekick. Ask me about his skills, projects, availability, or how to get in touch. Pick a topic below or type your own question!`,
  actions: []
};

export const FALLBACK_MESSAGE = {
  text: "Hmm, my comic-book brain doesn't have an answer for that yet 🤔. Try one of the topics below, or message Nico directly and he'll get back to you!",
  actions: [{ label: 'CONTACT NICO', type: 'nav', target: 'contacts' }]
};

// Quick-reply chips shown in the chatbot
export const QUICK_REPLIES = [...FAQ_ITEMS, ...CHAT_EXTRAS]
  .filter((item) => item.quick)
  .map((item) => ({ id: item.id, label: item.quick }));

// ------------------------------------------------------------
// Tiny keyword-matching engine (runs fully in the browser)
// ------------------------------------------------------------
const normalize = (text) =>
  text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const scoreItem = (item, normalized, tokens) => {
  const padded = ` ${normalized} `;
  let score = 0;

  item.keywords.forEach((kw) => {
    if (kw.includes(' ')) {
      if (padded.includes(` ${kw} `)) score += 2;
    } else if (tokens.includes(kw)) {
      score += 1;
    } else if (kw.length >= 5 && tokens.some((t) => t.startsWith(kw))) {
      // Handles plurals / suffixes: "projects" -> "project", "freelancing" -> "freelance"
      score += 0.75;
    }
  });

  return score;
};

export const findAnswer = (rawText) => {
  const normalized = normalize(rawText);
  if (!normalized) return FALLBACK_MESSAGE;

  const tokens = normalized.split(' ');
  const candidates = [...FAQ_ITEMS, ...CHAT_EXTRAS];

  let best = null;
  let bestScore = 0;

  candidates.forEach((item) => {
    const score = scoreItem(item, normalized, tokens);
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  });

  if (!best) return FALLBACK_MESSAGE;
  return { text: best.answer, actions: best.actions || [] };
};

export const getAnswerById = (id) => {
  const item = [...FAQ_ITEMS, ...CHAT_EXTRAS].find((i) => i.id === id);
  return item ? { text: item.answer, actions: item.actions || [] } : FALLBACK_MESSAGE;
};
