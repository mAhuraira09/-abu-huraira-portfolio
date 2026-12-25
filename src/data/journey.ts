import type { JourneyMilestone } from '../types';

/**
 * Verified learning journey milestones — no invented dates.
 * Add a `date` field only when a verified date is ready.
 */
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'academic',
    order: '01',
    status: 'In Progress',
    title: {
      en: 'Academic Foundation',
      bn: 'শিক্ষাজীবনের ভিত্তি',
    },
    description: {
      en: 'Currently studying at the Intermediate level in Bangladesh while building practical digital, creative, and communication skills alongside formal education.',
      bn: 'বাংলাদেশে ইন্টারমিডিয়েট পর্যায়ে অধ্যয়নরত; পাশাপাশি বাস্তবভিত্তিক ডিজিটাল, ক্রিয়েটিভ ও যোগাযোগ দক্ষতা গড়ে তুলছি।',
    },
  },
  {
    id: 'ai-tools',
    order: '02',
    status: 'Learning',
    title: {
      en: 'Exploring AI & Digital Tools',
      bn: 'AI ও ডিজিটাল টুলস অন্বেষণ',
    },
    description: {
      en: 'Began exploring practical Artificial Intelligence tools for studying, creative thinking, research, and everyday personal productivity.',
      bn: 'পড়াশোনা, সৃজনশীল চিন্তা, গবেষণা এবং দৈনন্দিন প্রোডাক্টিভিটির জন্য AI টুলসের বাস্তব ব্যবহার অন্বেষণ শুরু করেছি।',
    },
  },
  {
    id: 'jinious-zen-z',
    order: '03',
    status: 'Completed',
    title: {
      en: 'Jinious Zen Z Course',
      bn: 'Jinious Zen Z কোর্স সম্পন্ন',
    },
    description: {
      en: 'Completed a foundational course covering money management, presentation skills, AI fundamentals, marketing basics, and effective communication.',
      bn: 'মানি ম্যানেজমেন্ট, প্রেজেন্টেশন, AI, মার্কেটিং এবং কমিউনিকেশন বিষয়ক একটি ভিত্তিমূলক কোর্স সফলভাবে সম্পন্ন করেছি।',
    },
  },
  {
    id: 'prompt-engineering',
    order: '04',
    status: 'Learning',
    title: {
      en: 'AI & Prompt Engineering',
      bn: 'AI ও প্রম্পট ইঞ্জিনিয়ারিং',
    },
    description: {
      en: 'Learning how to structure clear prompts, verify AI outputs critically, and design repeatable workflows that solve practical problems.',
      bn: 'কার্যকর প্রম্পট লেখা, AI-এর ফলাফল যাচাই করা এবং বাস্তব সমস্যা সমাধানের জন্য কাজের ওয়ার্কফ্লো সাজাতে শিখছি।',
    },
  },
  {
    id: 'digital-skills',
    order: '05',
    status: 'In Progress',
    title: {
      en: 'Digital Skills Exploration',
      bn: 'ডিজিটাল স্কিলস অন্বেষণ',
    },
    description: {
      en: 'Actively exploring web development, digital marketing, YouTube SEO, graphic design, spoken English, and creative problem-solving.',
      bn: 'ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, YouTube SEO, গ্রাফিক ডিজাইন, স্পোকেন ইংলিশ ও ক্রিয়েটিভ প্রবলেম সলভিং নিয়মিত চর্চা করছি।',
    },
  },
  {
    id: 'product-ideas',
    order: '06',
    status: 'Planned Concept',
    title: {
      en: 'Building Product Ideas',
      bn: 'প্রোডাক্ট আইডিয়া পরিকল্পনা',
    },
    description: {
      en: 'Started shaping personal product concepts such as TaskAura and the HoRo productivity-agent ecosystem to turn curiosity into structured plans.',
      bn: 'কৌতূহলকে বাস্তব পরিকল্পনায় রূপ দিতে TaskAura ও HoRo প্রোডাক্টিভিটি এজেন্টের মতো ব্যক্তিগত প্রোডাক্ট কনসেপ্ট সাজানো শুরু করেছি।',
    },
  },
];
