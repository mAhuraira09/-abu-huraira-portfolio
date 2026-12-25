import type { ProjectItem } from '../types';

/**
 * Centralized Projects & Concept Lab Data
 * Honest labeling strictly enforced:
 * - Completed
 * - In Progress
 * - Learning
 * - Planned Concept
 */
export const projects: ProjectItem[] = [
  {
    id: 'taskaura',
    title: 'TaskAura',
    type: {
      en: 'Personal Experiment / Product Concept',
      bn: 'ব্যক্তিগত এক্সপেরিমেন্ট / প্রোডাক্ট কনসেপ্ট',
    },
    status: 'Planned Concept',
    statusLabel: {
      en: 'Planned Concept / Early Development',
      bn: 'পরিকল্পিত কনসেপ্ট / প্রাথমিক পরিকল্পনা',
    },
    summary: {
      en: 'A planned AI-powered productivity platform designed to help people manage tasks, study routines, habits, focus sessions, and personal progress inside one calm workspace.',
      bn: 'একটি পরিকল্পিত AI-চালিত প্রোডাক্টিভিটি প্ল্যাটফর্ম—যা টাস্ক, পড়ার রুটিন, অভ্যাস, ফোকাস সেশন এবং ব্যক্তিগত অগ্রগতিকে এক জায়গায় সাজাতে সাহায্য করবে।',
    },
    technologies: [
      { name: 'Product Planning', stage: 'Active' },
      { name: 'UI/UX Exploration', stage: 'Exploring' },
      { name: 'Firebase', stage: 'Considered' },
    ],
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      en: {
        overview:
          'TaskAura is an early-stage product concept exploring how students and independent learners can organize tasks, routines, and focus habits without juggling fragmented apps.',
        problem:
          'Many productivity apps either feel overly complex like corporate project tools or too minimal to connect daily tasks with long-term study routines and reflection.',
        goals: [
          'Keep daily task planning calm, fast, and uncluttered.',
          'Connect study routines, habit streaks, and focus sessions logically.',
          'Design a structure that can eventually integrate an AI assistant (HoRo).',
        ],
        research:
          'Ongoing personal observation of student study workflows, habit friction points, and common reasons people abandon task managers after the first week.',
        process:
          'Currently in concept framing: outlining core user journeys, information architecture, and MVP boundaries before committing to full technical implementation.',
        designDirection:
          'Focused, dark-neutral workspace philosophy with high contrast, clear hierarchy, and intentional visual restraint so the tool reduces noise instead of adding it.',
        plannedArchitecture: [
          'Frontend web interface (technology selection in progress)',
          'Cloud data sync and authentication — Firebase is being considered (not yet implemented)',
          'Future AI workflow connection with the HoRo assistant concept',
        ],
        outcomeStatus:
          'Planned Concept — no finished product, user metrics, or live deployment exist yet. Documentation will be updated honestly as development progresses.',
        lessonsLearned: [
          'Defining the real problem clearly matters more than rushing to add features.',
          'Starting with a small, focused MVP scope prevents burnout and over-engineering.',
          'Designing workflows on paper saves significant rework later.',
        ],
      },
      bn: {
        overview:
          'TaskAura একটি প্রাথমিক পর্যায়ের প্রোডাক্ট কনসেপ্ট, যেখানে শিক্ষার্থী ও স্ব-শিক্ষিত ব্যক্তিরা একাধিক অ্যাপ ব্যবহারের ঝামেলা ছাড়াই টাস্ক, রুটিন ও ফোকাস অভ্যাস সাজাতে পারবেন।',
        problem:
          'বেশিরভাগ প্রোডাক্টিভিটি অ্যাপ হয় কর্পোরেট প্রজেক্ট টুলের মতো অতিরিক্ত জটিল, নাহয় এতই সাধারণ যে প্রতিদিনের কাজ ও দীর্ঘমেয়াদি পড়ার রুটিনের মধ্যে কোনো সংযোগ থাকে না।',
        goals: [
          'প্রতিদিনের টাস্ক প্ল্যানিং সহজ, শান্ত ও ঝামেলাহীন রাখা।',
          'পড়ার রুটিন, অভ্যাস এবং ফোকাস সেশনকে একসূত্রে গাঁথা।',
          'ভবিষ্যতে HoRo AI অ্যাসিস্ট্যান্ট যুক্ত করার উপযোগী কাঠামো তৈরি করা।',
        ],
        research:
          'শিক্ষার্থীদের পড়াশোনার বাস্তব অভ্যাস ও প্রথম সপ্তাহের পর কেন অনেকেই টাস্ক ম্যানেজার ব্যবহার ছেড়ে দেন—তা নিয়ে চলমান ব্যক্তিগত পর্যবেক্ষণ।',
        process:
          'বর্তমানে কনসেপ্ট ফ্রেমিং পর্যায়ে আছে: পূর্ণাঙ্গ কোডিং শুরুর আগে মূল ইউজার ফ্লো, ইনফরমেশন আর্কিটেকচার ও MVP-এর সীমা নির্ধারণ করা হচ্ছে।',
        designDirection:
          'হাই-কন্ট্রাস্ট ও ডার্ক-নিউট্রাল ইন্টারফেস যেখানে অপ্রয়োজনীয় ডেকোরেশন বাদ দিয়ে কাজের ফোকাস বাড়ানোকে প্রাধান্য দেওয়া হবে।',
        plannedArchitecture: [
          'ওয়েব ফ্রন্টএন্ড ইন্টারফেস (টেকনোলজি নির্বাচন চলমান)',
          'ক্লাউড ডেটা ও অথেনটিকেশন — Firebase বিবেচনাধীন (এখনো বাস্তবায়ন হয়নি)',
          'ভবিষ্যতে HoRo অ্যাসিস্ট্যান্ট কনসেপ্টের সাথে সংযোগ',
        ],
        outcomeStatus:
          'পরিকল্পিত কনসেপ্ট — এখনো কোনো চূড়ান্ত প্রোডাক্ট, ইউজার পরিসংখ্যান বা লাইভ ডেপ্লয়মেন্ট নেই। অগ্রগতির সাথে সাথে তথ্য আপডেট করা হবে।',
        lessonsLearned: [
          'ফিচার বাড়ানোর চেয়ে মূল সমস্যাটি পরিষ্কারভাবে বোঝা বেশি গুরুত্বপূর্ণ।',
          'ছোট ও বাস্তবসম্মত MVP দিয়ে শুরু করলে ওভার-ইঞ্জিনিয়ারিং এড়ানো যায়।',
          'কোডিংয়ের আগে কাগজে ওয়ার্কফ্লো সাজালে অনেক সময় বাঁচে।',
        ],
      },
    },
  },
  {
    id: 'horo',
    title: 'HoRo — Personal Productivity Agent',
    type: {
      en: 'Personal Experiment / AI Agent Concept',
      bn: 'ব্যক্তিগত এক্সপেরিমেন্ট / AI এজেন্ট কনসেপ্ট',
    },
    status: 'Planned Concept',
    statusLabel: {
      en: 'Planned Concept',
      bn: 'পরিকল্পিত কনসেপ্ট',
    },
    summary: {
      en: 'A planned AI productivity assistant connected to the TaskAura ecosystem. The concept explores smart reminders, routine tracking, productivity insights, and concise progress reports.',
      bn: 'TaskAura ইকোসিস্টেমের সাথে যুক্ত একটি পরিকল্পিত AI প্রোডাক্টিভিটি অ্যাসিস্ট্যান্ট। এতে রিমাইন্ডার, রুটিন ট্র্যাকিং, প্রোডাক্টিভিটি ইনসাইট ও প্রগ্রেস রিপোর্টের ধারণা রয়েছে।',
    },
    technologies: [
      { name: 'AI Workflow Design', stage: 'Exploring' },
      { name: 'n8n', stage: 'Planned' },
      { name: 'Firebase', stage: 'Planned' },
    ],
    liveUrl: '',
    repoUrl: '',
  },
];
