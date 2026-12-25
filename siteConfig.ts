import type { SiteConfig } from '../types';

/**
 * Centralized Site Configuration — Abu Huraira
 * Edit this file to add your real photos, verified email, form access key, and social links.
 * Empty values are intentionally hidden in the UI so no fake contact details appear.
 */
export const siteConfig: SiteConfig = {
  identity: {
    name: 'ABU HURAIRA',
    monogram: 'AH',
    locationEn: 'Chattogram, Bangladesh',
    locationBn: 'চট্টগ্রাম, বাংলাদেশ',
    timezone: 'Asia/Dhaka (UTC+6)',
    sectorCode: 'CTG-01',
  },
  media: {
    // Replace with '/images/hero-portrait.jpg' after placing your real photo inside public/images/
    heroPortrait: '',
    // Replace with '/images/about-portrait.jpg' after placing your real photo inside public/images/
    aboutPortrait: '',
  },
  contact: {
    // Add your verified public email address when finalized (e.g. 'hello@yourdomain.com')
    publicEmail: '',
    // Choose 'web3forms' or 'formspree' once you add your key/endpoint below
    formProvider: 'none',
    web3formsAccessKey: '',
    formspreeEndpoint: '',
  },
  // Add active social links here — empty array hides the social row cleanly
  socials: [
    // Example: { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/your-handle' },
    // Example: { id: 'github', label: 'GitHub', url: 'https://github.com/your-handle' },
  ],
};
