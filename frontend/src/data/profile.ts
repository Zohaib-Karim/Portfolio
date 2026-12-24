export interface StatItem {
  id: string;
  label: string;
  target: number;
  decimals: number;
  accent: 'primary' | 'secondary' | 'neutral';
}

export interface PublicationInfo {
  badge: string;
  title: string;
  description: string;
  venue: string;
  date: string;
  url: string;
}

/**
 * Centralized placeholder links — replace these before deploying to production.
 */
export const PLACEHOLDER_LINKS = {
  // TODO: Replace with Syed Zohaib Karim's actual GitHub profile URL
  github: 'https://github.com/Zohaib-Karim',
  // TODO: Replace with Syed Zohaib Karim's actual LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/in/syed-zohaib-karim-017912289/',
  resume: '/resume.pdf',
  // TODO: Replace with actual IEEE Xplore DOI / paper URL
  ieeePaper: 'https://ieeexplore.ieee.org',
  // TODO: Replace with actual credential verification URLs
  credentialVerifyBase: 'https://www.credly.com',
} as const;

export const profile = {
  brandMark: 'SZK',
  name: 'Syed Zohaib Karim',
  badge: "B.Tech CSE '27 · SRM Institute of Science and Technology, Tiruchirappalli",
  subtitles: [
    'Data Scientist',
    'Data Analyst',
    'ML Enthusiast',
  ],
  fullSubtitle: 'Data Scientist | Data Analyst | ML Enthusiast',
  heroSummary:
    'Transforming raw datasets into actionable intelligence through statistical modeling, machine learning pipelines, and interactive analytics.',
  aboutBioPrefix: "I'm a final-year B.Tech Computer Science and Engineering student at",
  aboutInstitution: 'SRM Institute of Science and Technology, Tiruchirappalli',
  aboutBioSuffix:
    '(graduating May 2027), passionate about turning complex datasets into clear, high-impact decisions. From building NLP classifiers on 100K+ civic complaints to architecting SQL & Power BI executive dashboards, I bridge rigorous quantitative analysis with production-ready engineering.',
  email: 'karim.zohaib2004@gmail.com',
  location: 'Tiruchirappalli, India',
  portraitSrc: '/images/portrait.webp',
  portraitAlt: 'Portrait of Syed Zohaib Karim.',
  stats: [
    { id: 'cgpa', label: 'CGPA', target: 9.29, decimals: 2, accent: 'primary' },
    { id: 'internships', label: 'Internships', target: 8, decimals: 0, accent: 'neutral' },
    { id: 'certifications', label: 'Certifications', target: 25, decimals: 0, accent: 'primary' },
    { id: 'ieee', label: 'IEEE Paper', target: 1, decimals: 0, accent: 'secondary' },
  ] satisfies StatItem[],
  publication: {
    badge: 'IEEE PUBLICATION · JUL 2025',
    title: 'AI-Driven Predictive Resource Allocation for Disaster Response',
    description:
      'Published research exploring predictive machine learning models for rapid emergency resource optimization.',
    venue: 'IEEE Conference Proceedings',
    date: 'Jul 2025',
    url: PLACEHOLDER_LINKS.ieeePaper,
  } satisfies PublicationInfo,
  footerText: '© 2026 Syed Zohaib Karim. All rights reserved.',
} as const;
