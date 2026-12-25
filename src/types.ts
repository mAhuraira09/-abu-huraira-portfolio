export type Language = 'en' | 'bn';

export type StatusKind = 'Completed' | 'In Progress' | 'Learning' | 'Planned Concept';

export type SkillStage = 'Exploring' | 'Learning' | 'Developing' | 'Practicing';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface SiteConfig {
  identity: {
    name: string;
    monogram: string;
    locationEn: string;
    locationBn: string;
    timezone: string;
    sectorCode: string;
  };
  media: {
    heroPortrait: string; // Put real photo in /public/images/hero-portrait.jpg and update path here
    aboutPortrait: string; // Put real photo in /public/images/about-portrait.jpg and update path here
  };
  contact: {
    publicEmail: string; // Leave empty until verified email is ready
    formProvider: 'web3forms' | 'formspree' | 'none';
    web3formsAccessKey: string; // Paste key here when ready
    formspreeEndpoint: string; // e.g. https://formspree.io/f/yourFormId
  };
  socials: SocialLink[]; // Keep empty or omit unavailable links — UI hides empty entries automatically
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  goals: string[];
  research: string;
  process: string;
  designDirection: string;
  plannedArchitecture: string[];
  outcomeStatus: string;
  lessonsLearned: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: { en: string; bn: string };
  status: StatusKind;
  statusLabel: { en: string; bn: string };
  summary: { en: string; bn: string };
  technologies: { name: string; stage: string }[];
  liveUrl: string;
  repoUrl: string;
  caseStudy?: {
    en: ProjectCaseStudy;
    bn: ProjectCaseStudy;
  };
}

export interface JourneyMilestone {
  id: string;
  order: string;
  status: StatusKind;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  date?: string; // Omit until verified date is provided
}
