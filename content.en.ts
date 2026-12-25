import type { SkillStage } from '../types';

export interface SkillItem {
  id: string;
  code: string;
  title: string;
  stage: SkillStage;
  summary: string;
  focusPoints: string[];
}

export interface ExploringItem {
  id: string;
  label: string;
  note: string;
}

export const contentEn = {
  skipToContent: 'Skip to main content',
  nav: {
    about: 'About',
    skills: 'Skills',
    concepts: 'Concepts',
    journey: 'Journey',
    contact: 'Contact',
    commands: 'Commands',
    langToggle: 'বাং',
    langToggleLabel: 'Switch language to Bengali',
  },
  dock: {
    explore: 'Explore',
    concepts: 'Concepts',
    contact: 'Contact',
    commands: 'Cmds',
  },
  portal: {
    badge: 'SYSTEM INITIALIZATION',
    title: 'DOOMSDAY PROTOCOL',
    subtitle: 'A New Digital Identity Is Waiting.',
    initBtn: 'INITIALIZE EXPERIENCE',
    skipBtn: 'SKIP INTRO',
    fallbackNote: 'Lightweight Core Mode active',
    activating: 'ENGAGING PORTAL...',
  },
  hero: {
    eyebrow: 'CTG-01 // CHATTOGRAM, BANGLADESH',
    name: 'ABU HURAIRA',
    headline: "Building Skills. Creating Ideas. Shaping What's Next.",
    description:
      'A student and ambitious emerging independent professional exploring Artificial Intelligence, technology, creativity, communication, and digital problem-solving.',
    primaryCta: 'Explore Concepts',
    secondaryCta: 'View Journey',
    portraitLabel: 'HERO PORTRAIT',
    portraitHint: 'Place real photo in public/images/hero-portrait.jpg (4:5 ratio)',
    scrollHint: 'Scroll to enter',
  },
  about: {
    eyebrow: '01 / IDENTITY',
    title: 'ABOUT ME',
    lead: 'Education creates opportunities. Skills create possibilities. Practical execution creates impact.',
    paragraphs: [
      'My name is Abu Huraira. I am a student at the Intermediate level and an emerging independent professional based in Chattogram, Bangladesh.',
      'I am continuously exploring Artificial Intelligence, technology, entrepreneurship, creativity, communication, and digital problem-solving—with a long-term vision of becoming a multi-skilled independent professional who creates meaningful solutions.',
      'I believe in staying honest about where I am today while holding high standards for how I learn, think, and build what comes next.',
    ],
    portraitLabel: 'ABOUT PORTRAIT',
    portraitHint: 'Place real photo in public/images/about-portrait.jpg (4:5 ratio)',
    metaRole: 'Student & Emerging Independent Professional',
    metaFocus: 'AI, Technology & Creative Problem-Solving',
    metaLocation: 'Chattogram, Bangladesh',
  },
  skills: {
    eyebrow: '02 / CAPABILITIES',
    title: 'SKILLS & FOCUS AREAS',
    subtitle:
      'Five active areas I am genuinely learning, practicing, and developing right now—presented transparently without inflated scores or artificial percentages.',
    items: [
      {
        id: 'ai-tools',
        code: 'MOD-01',
        title: 'Artificial Intelligence & AI Tools',
        stage: 'Learning',
        summary: 'Exploring how modern AI systems support learning, research, workflows, and everyday digital products.',
        focusPoints: ['Prompt structuring & iteration', 'AI-assisted study workflows', 'Evaluating outputs critically'],
      },
      {
        id: 'digital-marketing',
        code: 'MOD-02',
        title: 'Digital Marketing',
        stage: 'Exploring',
        summary: 'Studying audience understanding, content discoverability, and practical fundamentals of online growth.',
        focusPoints: ['Content positioning basics', 'YouTube SEO fundamentals', 'Clear value communication'],
      },
      {
        id: 'communication',
        code: 'MOD-03',
        title: 'Communication & Public Speaking',
        stage: 'Developing',
        summary: 'Building clarity, confidence, and structured expression across writing, presentations, and spoken English.',
        focusPoints: ['Presentation structure', 'Spoken English practice', 'Active listening & clarity'],
      },
      {
        id: 'writing',
        code: 'MOD-04',
        title: 'Writing & Content Creation',
        stage: 'Practicing',
        summary: 'Turning curiosity and ideas into structured notes, clear explanations, and purposeful digital content.',
        focusPoints: ['Structured outlining', 'Concise editorial writing', 'Educational storytelling'],
      },
      {
        id: 'design',
        code: 'MOD-05',
        title: 'Graphic Design & Creative Thinking',
        stage: 'Developing',
        summary: 'Developing visual judgment, composition, typography awareness, and creative problem-solving habits.',
        focusPoints: ['Visual hierarchy & balance', 'Color & contrast restraint', 'Concept ideation'],
      },
    ] as SkillItem[],
  },
  concepts: {
    eyebrow: '03 / CONCEPT LAB',
    title: 'SELECTED CONCEPTS',
    subtitle:
      'Honest early-stage ideas and product plans. Every entry is clearly labeled—nothing unfinished is presented as a completed product.',
    viewCaseStudy: 'Open Concept Case Study',
    archiveBanner:
      'Archive Initializing — Verified completed builds and live projects will be logged here as they ship.',
    plannedNotice: 'Planned Concept — No live release or completed implementation yet.',
    caseStudyLabels: {
      badge: 'CONCEPT CASE STUDY',
      overview: 'Overview',
      problem: 'Problem Statement',
      goals: 'Core Goals',
      research: 'Early Research',
      process: 'Current Process',
      design: 'Design Direction',
      architecture: 'Planned Architecture',
      outcome: 'Current Outcome & Status',
      lessons: 'Lessons Learned So Far',
      close: 'Close',
    },
  },
  journey: {
    eyebrow: '04 / PROGRESSION',
    title: 'MY JOURNEY',
    subtitle:
      'Verified phases of my learning and personal growth so far. Dates are intentionally omitted until confirmed.',
    statusMap: {
      Completed: 'Completed',
      'In Progress': 'In Progress',
      Learning: 'Learning',
      'Planned Concept': 'Planned Concept',
    },
  },
  exploring: {
    eyebrow: '05 / RADAR',
    title: 'CURRENTLY EXPLORING',
    subtitle:
      'Topics, tools, and disciplines actively on my learning radar right now. Select any node to see why it matters to me.',
    items: [
      { id: 'ai', label: 'Artificial Intelligence', note: 'Understanding how intelligent systems can simplify everyday challenges.' },
      { id: 'prompt', label: 'Prompt Engineering', note: 'Writing clearer instructions and building repeatable AI workflows.' },
      { id: 'prod-sys', label: 'AI Productivity Systems', note: 'Connecting tasks, notes, and routines into calm personal systems.' },
      { id: 'web-dev', label: 'Web Development', note: 'Learning how modern interfaces and practical web apps are built.' },
      { id: 'dm', label: 'Digital Marketing', note: 'Exploring how useful ideas reach the right audience honestly.' },
      { id: 'yt-seo', label: 'YouTube SEO', note: 'Studying titles, search intent, and discoverability for video content.' },
      { id: 'gfx', label: 'Graphic Design', note: 'Practicing layout clarity, typography, and purposeful visual direction.' },
      { id: 'english', label: 'Communication & Spoken English', note: 'Building confidence to share ideas clearly across global spaces.' },
      { id: 'entrep', label: 'Entrepreneurship', note: 'Learning how sustainable value and independent projects take shape.' },
      { id: 'bizdev', label: 'Business Development', note: 'Understanding problem-solution fit, trust, and long-term growth.' },
      { id: 'cps', label: 'Creative Problem Solving', note: 'Breaking complex questions into structured, testable next steps.' },
    ] as ExploringItem[],
  },
  philosophy: {
    eyebrow: '06 / PRINCIPLE',
    title: 'BEYOND THE ORDINARY',
    primaryQuote: 'Think Beyond Limits. Learn Without Boundaries. Build With Purpose.',
    secondaryQuote: 'Learn Continuously. Think Independently. Create Meaningful Solutions.',
  },
  contact: {
    eyebrow: '07 / TRANSMISSION',
    title: 'CONTACT',
    subtitle:
      'Reach out for thoughtful conversations, learning collaborations, or future opportunities. Contact details are kept unpopulated until finalized.',
    statusNotConfigured: 'Contact Details Pending Configuration',
    statusNotConfiguredBody:
      'Public email, form access key (Web3Forms / Formspree), and active social links have not been finalized yet. Configure them inside src/data/siteConfig.ts to enable live submissions.',
    emailLabel: 'Direct Email',
    emailEmpty: 'Not published yet — editable in siteConfig.ts',
    formTitle: 'Send a Message',
    nameLabel: 'Your Name',
    namePlaceholder: 'Enter your name',
    emailInputLabel: 'Your Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message...',
    submitBtn: 'Send Message',
    sendingBtn: 'Sending...',
    mailtoBtn: 'Open Mail App (Fallback)',
    mailtoDisabled: 'Configure publicEmail in siteConfig.ts to activate mailto fallback.',
    sentSuccess: 'Your message has been sent. Thank you for reaching out.',
    sentError: 'Message could not be sent right now. Please try again or use the email option.',
    formNoticePrefix: 'Demo state:',
    formNoticeBody:
      'No form provider key is connected yet. Messages will not be transmitted until Web3Forms or Formspree is configured in src/data/siteConfig.ts.',
    socialsLabel: 'Connected Channels',
    socialsEmpty: 'Social links are intentionally hidden until finalized.',
  },
  footer: {
    tagline: 'Knowledge creates opportunities. Skills create possibilities. Action creates impact.',
    backToTop: 'Back to Top',
    replayIntro: 'Replay Portal',
    rights: 'Abu Huraira. Built with authentic ambition.',
  },
  commandPalette: {
    title: 'Command Core',
    placeholder: 'Search sections, actions, or hidden commands...',
    empty: 'No matching command found.',
    groups: {
      navigation: 'Navigation',
      system: 'System Actions',
      easterEggs: 'Classified Commands',
    },
    actions: {
      toggleLang: 'Switch Language (EN / বাং)',
      replayIntro: 'Replay Reactor Portal Intro',
      togglePerf: 'Toggle Lightweight 3D Mode',
      override: 'PROTOCOL OVERRIDE',
      status: 'SYSTEM STATUS',
      ctg: 'CTG-01',
      log: 'REACTOR LOG',
    },
    hint: 'Use ↑↓ to navigate · Enter to run · Esc to close',
  },
  easterEggs: {
    overrideTitle: 'PROTOCOL OVERRIDE // ENGAGED',
    overrideDesc: 'Diagnostic energy pulse routed through the primary interface. Normal usability preserved.',
    statusTitle: 'SYSTEM STATUS',
    statusItems: [
      { label: 'Mode', value: 'Learning & Building' },
      { label: 'Active Focus Areas', value: '5 Areas' },
      { label: 'Logged Concepts', value: '2 (Planned Concept)' },
      { label: 'WebGL / 3D Mode', value: '' }, // Filled dynamically
    ],
    ctgTitle: 'SECTOR CTG-01',
    ctgDesc: 'Chattogram, Bangladesh — Asia/Dhaka (UTC+6). Where curiosity meets independent ambition.',
    logTitle: 'REACTOR LOG',
    logEntries: [
      'Logged academic foundation: Intermediate level (Bangladesh).',
      'Completed Jinious Zen Z course (presentation, AI, marketing, communication).',
      'Drafted TaskAura concept architecture and HoRo assistant vision.',
      'Currently iterating on web development, prompt engineering, and spoken English.',
    ],
    dismiss: 'Close Panel',
  },
};
