import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Certificate.css';

const CERTIFICATES_DATA = [
  {
    id: 0,
    featured: true,
    badgeTag: 'HONOR #01',
    category: 'RESEARCH & HONORS',
    title: 'Best Presentation — ICDTE 2026 (Okayama, Japan)',
    issuer: '10th Int’l Conf. on Digital Technology in Education',
    issuerTag: 'ICDTE • JAPAN',
    issuerColor: '#0F4C81',
    date: 'OCT 30 – NOV 1, 2026 • PAPER DE5016 (INDEXED)',
    description:
      'Awarded Best Presentation in Okayama, Japan for our indexed Vocaboo paper translating Cebuano mother-tongue education into an adaptive vocabulary platform.',
    skills: ['Best Presenter', 'Okayama, Japan', 'Vocaboo Research', 'Indexed DE5016'],
    imageUrl: '/icdte-2026-certificate.png',
    credentialUrl: '/pdfs/ICDTE_2026_Certificate.pdf',
    verified: true
  },
  {
    id: 1,
    badgeTag: 'BADGE #01',
    category: 'CLOUD & AI',
    title: 'AWS Academy Graduate - Generative AI Foundations',
    issuer: 'Amazon Web Services (AWS)',
    issuerTag: 'AWS ACADEMY',
    issuerColor: '#FF9900',
    date: 'OFFICIAL AWS ISSUED • VERIFIED',
    description: 'Verifies proficiency in foundational generative AI, large language models (LLMs), prompt engineering, and deploying secure AI models using AWS Cloud infrastructure.',
    skills: ['Generative AI', 'AWS Cloud', 'Prompt Engineering', 'LLMs', 'Machine Learning'],
    imageUrl: 'https://images.credly.com/images/7fa09e71-4149-4d59-9066-14fc8a3e0f39/linkedin_thumb_blob',
    credentialUrl: 'https://www.credly.com/badges/17a2ab97-4c50-4b8a-8324-0aaf183932fd/public_url',
    verified: true
  },
  {
    id: 2,
    badgeTag: 'BADGE #02',
    category: 'CLOUD & AI',
    title: 'AWS Academy Graduate - Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    issuerTag: 'AWS ACADEMY',
    issuerColor: '#FF9900',
    date: 'OFFICIAL AWS ISSUED • VERIFIED',
    description: 'Demonstrates comprehensive understanding of AWS core cloud infrastructure, compute architectures, cloud security, IAM policies, and cloud cost management.',
    skills: ['AWS Architecture', 'Cloud Computing', 'Cloud Security', 'IAM & Storage', 'DevOps'],
    imageUrl: 'https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/linkedin_thumb_blob',
    credentialUrl: 'https://www.credly.com/badges/2ac02bf4-4468-4abd-9b20-2172c16c580d/public_url',
    verified: true
  },
  {
    id: 16,
    badgeTag: 'BADGE #03',
    category: 'CLOUD & AI',
    title: 'AWS Academy Graduate - Cloud Architecting',
    issuer: 'Amazon Web Services (AWS)',
    issuerTag: 'AWS ACADEMY',
    issuerColor: '#FF9900',
    date: 'OFFICIAL AWS ISSUED • VERIFIED',
    description: 'Validates expertise designing resilient, scalable, and highly available cloud architectures on AWS using core compute, storage, VPC networking, and serverless patterns.',
    skills: ['Cloud Architecting', 'AWS Solutions', 'VPC Networking', 'High Availability', 'Cloud Security'],
    imageUrl: 'https://images.credly.com/images/fcafd0c9-42da-4703-a191-0c397203dc1b/linkedin_thumb_blob',
    credentialUrl: 'https://www.credly.com/badges/075181bd-852c-4356-b691-f21235a77ed9/public_url',
    verified: true
  },
  {
    id: 3,
    badgeTag: 'BADGE #04',
    category: 'PROJECT MANAGEMENT',
    title: 'Generative AI Overview for Project Managers',
    issuer: 'Project Management Institute (PMI)',
    issuerTag: 'PMI INSTITUTE',
    issuerColor: '#8A2BE2',
    date: 'OFFICIAL PMI ISSUED • VERIFIED',
    description: 'Authoritative certification from PMI validating methods to harness generative AI tools, prompt engineering, and automated risk analysis for modern project delivery.',
    skills: ['AI for Project Managers', 'Prompt Engineering', 'Sprint Velocity', 'Risk Automation', 'PMI Framework'],
    imageUrl: 'https://images.credly.com/images/f5c094f4-e07c-44e0-b685-4ffd8980fd53/linkedin_thumb_blob',
    credentialUrl: 'https://www.credly.com/badges/6c38e97c-49a4-49f5-b60e-47f223cd7c09/public_url',
    verified: true
  },
  {
    id: 4,
    badgeTag: 'BADGE #05',
    category: 'PROJECT MANAGEMENT',
    title: 'Fundamentals of Predictive Project Management',
    issuer: 'Project Management Institute (PMI)',
    issuerTag: 'PMI KICKOFF',
    issuerColor: '#8A2BE2',
    date: 'OFFICIAL PMI ISSUED • VERIFIED',
    description: 'Validates mastery of traditional project management foundations: project charter creation, stakeholder alignment, WBS scheduling, and proactive risk mitigation.',
    skills: ['Project Charters', 'WBS Scheduling', 'Stakeholder Alignment', 'Risk Mitigation', 'Schedule Management'],
    imageUrl: 'https://images.credly.com/images/37f7183c-9a25-4c72-916d-0c21572f5875/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/f4e91329-50b7-4da1-91a9-9a6d0cb73e01/public_url',
    verified: true
  },
  {
    id: 5,
    badgeTag: 'BADGE #06',
    category: 'UI/UX & DESIGN',
    title: 'Enterprise Design Thinking Practitioner',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Certifies competency in human-centered design frameworks at scale, user empathy mapping, rapid iterative prototyping, and multidisciplinary design synthesis.',
    skills: ['Design Thinking', 'User Experience (UX)', 'Rapid Prototyping', 'User Research', 'Empathy Mapping'],
    imageUrl: 'https://images.credly.com/images/520b12b6-dac0-4731-a4f6-e41427201422/linkedin_thumb_BadgeEmblem_EnterpriseDesignThinkingPractitioner.png',
    credentialUrl: 'https://www.credly.com/badges/ac317221-30a8-456b-aed2-68e6c4abc3bf/public_url',
    verified: true
  },
  {
    id: 6,
    badgeTag: 'BADGE #07',
    category: 'PROJECT MANAGEMENT',
    title: 'Project Management Fundamentals',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Demonstrates end-to-end project lifecycle governance: scoping, budgeting, communication planning, monitoring milestones, change management, and project closure.',
    skills: ['Project Governance', 'Scope Management', 'Communication Planning', 'Quality Assurance', 'Milestone Tracking'],
    imageUrl: 'https://images.credly.com/images/a4f13de3-9fc7-4d94-8f31-076999c2d06e/linkedin_thumb_BadgeEmblem_ProjectManagementFundamentals.png',
    credentialUrl: 'https://www.credly.com/badges/8ffe7e6e-7565-45c9-b625-e98668349f35/public_url',
    verified: true
  },
  {
    id: 7,
    badgeTag: 'BADGE #08',
    category: 'PROJECT MANAGEMENT',
    title: 'Agile Explorer',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Validates thorough understanding of Agile manifestos, Scrum sprint ceremonies, backlog grooming, kanban workflows, and collaborative delivery velocity.',
    skills: ['Agile Methodologies', 'Scrum Sprint Planning', 'Kanban Velocity', 'Continuous Delivery', 'Backlog Refinement'],
    imageUrl: 'https://images.credly.com/images/3b7846e2-bdbd-4ed6-8543-182f47502190/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/6f44e903-0644-4815-91d1-23ed24fefe26/public_url',
    verified: true
  },
  {
    id: 8,
    badgeTag: 'BADGE #09',
    category: 'CLOUD & AI',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Verifies knowledge of AI disciplines: NLP, computer vision, machine learning algorithms, deep learning neural networks, AI ethics, and hands-on IBM Watson Studio.',
    skills: ['Artificial Intelligence', 'Natural Language Processing', 'Machine Learning', 'Computer Vision', 'IBM Watson'],
    imageUrl: 'https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/290684cb-93b8-4b27-9bdd-a87bbae66d18/public_url',
    verified: true
  },
  {
    id: 9,
    badgeTag: 'BADGE #10',
    category: 'SECURITY & DEVOPS',
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Covers core cybersecurity defenses, threat vectors, penetration countermeasures, social engineering prevention, cryptography protocols, and security operations.',
    skills: ['Cybersecurity', 'Threat Analysis', 'Cryptography', 'Network Defense', 'Incident Response'],
    imageUrl: 'https://images.credly.com/images/50b96632-6cbb-40b7-ac0e-b83f49ff7f94/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/2fea6dc5-b86d-4792-87e2-9af46a9f3e2a/public_url',
    verified: true
  },
  {
    id: 10,
    badgeTag: 'BADGE #11',
    category: 'UI/UX & DESIGN',
    title: 'Graphic Design Essentials',
    issuer: 'Canva Design School',
    issuerTag: 'CANVA DESIGN',
    issuerColor: '#00C4CC',
    date: 'ISSUED SEPT 2024 • VERIFIED',
    description: 'Comprehensive certification in visual design foundations: typography harmony, layout architecture, color palette balance, branding identity, and design aesthetics.',
    skills: ['Graphic Design', 'Visual Hierarchy', 'Typography Balance', 'Color Theory', 'UI Branding'],
    isCanva: true,
    credentialUrl: 'https://www.canva.com/en/design-school/certification-award/14437359-f910-450a-aee7-d7d00df19397',
    verified: true
  },
  {
    id: 11,
    badgeTag: 'BADGE #12',
    category: 'SECURITY & DEVOPS',
    title: 'Linux Unhatched',
    issuer: 'Cisco & NDG',
    issuerTag: 'CISCO / NDG',
    issuerColor: '#0084B4',
    date: 'OFFICIAL CISCO ISSUED • VERIFIED',
    description: 'Certifies mastery of Linux command line operations, directory tree hierarchy navigation, file permissions & ownership configurations, and bash shell scripting.',
    skills: ['Linux CLI', 'Shell Scripting', 'File System Security', 'Permissions (chmod/chown)', 'Sysadmin Basics'],
    imageUrl: 'https://images.credly.com/images/f25ec9d4-c59d-49b9-944a-f160012e81cd/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/34db0b6c-042c-4624-843b-d27da6d74534/public_url',
    verified: true
  },
  {
    id: 12,
    badgeTag: 'BADGE #13',
    category: 'PROFESSIONAL SKILLS',
    title: 'English for IT 2',
    issuer: 'Cisco & OpenEDG',
    issuerTag: 'CISCO / OPENEDG',
    issuerColor: '#0084B4',
    date: 'CEFR B2 LEVEL • VERIFIED',
    description: 'Certifies advanced technical English communication at CEFR B2 level, focused on engineering negotiations, system documentation, and cross-functional team leadership.',
    skills: ['Technical Documentation', 'B2 English', 'Engineering Communication', 'Global Team Sync'],
    imageUrl: 'https://images.credly.com/images/ca317486-3494-488b-b2a7-b49270d98f21/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/29fa34e1-5d58-4764-ae64-7d08672934b6/public_url',
    verified: true
  },
  {
    id: 13,
    badgeTag: 'BADGE #14',
    category: 'PROFESSIONAL SKILLS',
    title: 'English for IT 1',
    issuer: 'Cisco & OpenEDG',
    issuerTag: 'CISCO / OPENEDG',
    issuerColor: '#0084B4',
    date: 'OFFICIAL CISCO ISSUED • VERIFIED',
    description: 'Demonstrates professional proficiency with tech terminology, IT customer support phrasing, UX discussions, software engineering concepts, and network operations.',
    skills: ['IT Terminology', 'UX Phrasing', 'Software Concepts', 'Client Support Phrasing'],
    imageUrl: 'https://images.credly.com/images/77b1ea15-6287-4d97-8ecd-c5afa2d137ea/linkedin_thumb_image.png',
    credentialUrl: 'https://www.credly.com/badges/c0178d5b-097d-462f-9924-3c151167c364/public_url',
    verified: true
  },
  {
    id: 14,
    badgeTag: 'BADGE #15',
    category: 'PROFESSIONAL SKILLS',
    title: 'Create Digital Content, Communicate & Collaborate Online',
    issuer: 'Cisco & OpenEDG',
    issuerTag: 'CISCO / OPENEDG',
    issuerColor: '#0084B4',
    date: 'OFFICIAL CISCO ISSUED • VERIFIED',
    description: 'Validates ability to generate high-quality digital multimedia content, maintain digital security hygiene, and operate collaborative tools across hybrid work environments.',
    skills: ['Digital Content Creation', 'Hybrid Collaboration', 'Remote Teamwork', 'Digital Media Tools'],
    imageUrl: 'https://images.credly.com/images/af525f6d-70fb-4345-80d4-ca62fca81b45/linkedin_thumb_blob',
    credentialUrl: 'https://www.credly.com/badges/5e1b99d6-b508-4345-a8db-776d383d64e8/public_url',
    verified: true
  },
  {
    id: 15,
    badgeTag: 'BADGE #16',
    category: 'PROFESSIONAL SKILLS',
    title: 'Lifelong Professional Skills',
    issuer: 'IBM SkillsBuild',
    issuerTag: 'IBM SKILLSBUILD',
    issuerColor: '#0F62FE',
    date: 'OFFICIAL IBM ISSUED • VERIFIED',
    description: 'Covers essential workplace survival and leadership skills: high-stakes creative thinking, active listening, multidisciplinary alignment, and emotional intelligence in tech teams.',
    skills: ['Professional Communication', 'Complex Problem Solving', 'Creative Thinking', 'Team Alignment'],
    imageUrl: 'https://images.credly.com/images/bd8fbf44-68d6-4e84-92fe-4991e1a339c0/linkedin_thumb_BadgeEmblem_LifelongProfessionalSkills.png',
    credentialUrl: 'https://www.credly.com/badges/702d93d3-0aec-46ba-b8f5-5cf9290167aa/public_url',
    verified: true
  }
];

const CATEGORIES = [
  'ALL',
  'RESEARCH & HONORS',
  'CLOUD & AI',
  'PROJECT MANAGEMENT',
  'UI/UX & DESIGN',
  'SECURITY & DEVOPS',
  'PROFESSIONAL SKILLS'
];

const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  const trackRef = useRef(null);

  // Filtered Certificates
  const filteredCertificates = activeCategory === 'ALL'
    ? CERTIFICATES_DATA
    : CERTIFICATES_DATA.filter((cert) => cert.category === activeCategory);

  // Update scroll metrics
  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    const maxScroll = scrollWidth - clientWidth;
    
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    
    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    
    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, filteredCertificates]);

  // Smooth scroll left and right
  const scrollByAmount = (offset) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: offset,
      behavior: 'smooth'
    });
  };

  // Drag to scroll functionality
  const handleMouseDown = (e) => {
    // Only drag with left mouse button and not on links/buttons
    if (e.button !== 0 || e.target.closest('a, button')) return;
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeftState(trackRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Drag speed multiplier
    trackRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Switch category and reset horizontal scroll cleanly without jumping
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="comic-certificates-section" id="trophy-vault">
      {/* Background Dots */}
      <div className="comic-certificates-bg" aria-hidden="true">
        <div className="certificates-dots-screen" />
      </div>

      <div className="comic-certificates-container">
        {/* Comic Header - Centered */}
        <div className="comic-section-header">
          <div className="comic-header-badge">
            <span className="badge-issue">TROPHY VAULT</span>
            <span className="badge-rule">{CERTIFICATES_DATA.length} OFFICIAL MERITS &bull; ICDTE 2026 JAPAN HONOREE</span>
          </div>

          <h2 className="comic-section-title">
            ACCREDITATIONS &amp; <span className="title-highlight">BADGES</span>
          </h2>

          <p className="comic-section-subtitle">
            VERIFIED INDUSTRY CREDENTIALS FROM AWS, IBM, PMI, CISCO &amp; CANVA
          </p>
        </div>

        {/* Category Filter Pills (Centered) & Nav Arrows */}
        <div className="cert-filter-and-controls">
          <div className="cert-category-filters" role="tablist">
            {CATEGORIES.map((cat) => {
              const count = cat === 'ALL' 
                ? CERTIFICATES_DATA.length 
                : CERTIFICATES_DATA.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`cert-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  <span className="filter-pill-text">{cat}</span>
                  <span className="filter-pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <div className="cert-nav-controls">
            <button
              type="button"
              className={`comic-arrow-btn ${!canScrollLeft ? 'disabled' : ''}`}
              onClick={() => scrollByAmount(-380)}
              disabled={!canScrollLeft}
              aria-label="Scroll credentials left"
            >
              <span>&#9664; PREV</span>
            </button>

            <button
              type="button"
              className={`comic-arrow-btn ${!canScrollRight ? 'disabled' : ''}`}
              onClick={() => scrollByAmount(380)}
              disabled={!canScrollRight}
              aria-label="Scroll credentials right"
            >
              <span>NEXT &#9654;</span>
            </button>
          </div>
        </div>

        {/* Certificate Cards Horizontal Runway */}
        <div 
          className={`comic-certificates-horizontal-track ${isDragging ? 'is-dragging' : ''}`}
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') scrollByAmount(-360);
            if (e.key === 'ArrowRight') scrollByAmount(360);
          }}
          aria-label="Horizontally scrollable certificates list"
        >
          {filteredCertificates.map((cert) => {
            const hasImgError = imgErrors[cert.id];
            return (
              <div
                key={cert.id}
                className={`comic-certificate-card-horizontal ${cert.featured ? 'is-featured' : ''}`}
              >
                {/* Header Ribbon */}
                <div className="cert-card-header">
                  <div className="cert-header-left">
                    <span className="cert-badge-tag">{cert.badgeTag}</span>
                    <span 
                      className="cert-issuer-tag" 
                      style={{ backgroundColor: cert.issuerColor || '#FF2E63' }}
                    >
                      {cert.issuerTag}
                    </span>
                  </div>
                  <span className="cert-verified-stamp">
                    {cert.featured ? '★ BEST PRESENTER' : '✓ VERIFIED'}
                  </span>
                </div>

                {/* Certificate Body */}
                <div className="cert-card-body">
                  {/* Badge Showcase Display Box */}
                  <div className="cert-emblem-showcase-box">
                    <div className="cert-box-halftone-bg" aria-hidden="true" />
                    {cert.isCanva ? (
                      <div className="canva-custom-badge-large">
                        <div className="canva-gradient-disc-large">
                          <span className="canva-wordmark-large">Canva</span>
                          <span className="canva-badge-subtitle-large">DESIGN SCHOOL</span>
                          <span className="canva-star-sparkle-large">&#10022;</span>
                        </div>
                      </div>
                    ) : !hasImgError && cert.imageUrl ? (
                      <img 
                        src={cert.imageUrl} 
                        alt={`${cert.title} official badge`}
                        className="cert-real-badge-img-large"
                        onError={() => handleImageError(cert.id)}
                      />
                    ) : (
                      <div className="cert-fallback-icon-large">
                        <span>&#127942;</span>
                      </div>
                    )}
                  </div>

                  {/* Issuer & Title Info */}
                  <div className="cert-meta-info">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <h3 className="cert-title" title={cert.title}>{cert.title}</h3>
                    <span className="cert-date">{cert.date}</span>
                  </div>

                  <p className="cert-description">{cert.description}</p>

                  {/* Skills tags */}
                  <div className="cert-skills-pills">
                    {cert.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="cert-skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Action button */}
                  <div className="cert-action-box">
                    <a 
                      href={cert.credentialUrl} 
                      className="comic-btn btn-secondary-speech cert-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{cert.featured ? 'VIEW CERTIFICATE ↗' : 'VERIFY CREDENTIAL ↗'}</span>
                    </a>
                  </div>
                </div>

                {/* Paper Fold Overlay */}
                <div className="cert-paper-crease" />
              </div>
            );
          })}

          {/* In-Progress Template Slot at end of track */}
          <div className="comic-certificate-card-horizontal cert-card-in-progress">
            <div className="cert-in-progress-content">
              <div className="cert-plus-circle">&#10133;</div>
              <span className="cert-in-progress-badge">BSIT SENIOR YEAR &bull; CIT-U</span>
              <h3 className="cert-in-progress-title">NEXT MERIT IN PROGRESS</h3>
              <p className="cert-in-progress-text">
                Continuous education, 4th Year BSIT Senior Capstone &amp; advanced cloud / project management accreditations currently underway.
              </p>
              <div className="in-progress-status-strip">
                <span className="comic-pill yellow">&#9733; EXPANDING TROPHY VAULT &#9733;</span>
              </div>
            </div>
            <div className="cert-paper-crease" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Certificates;