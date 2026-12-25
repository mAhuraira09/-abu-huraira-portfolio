import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Command,
  Compass,
  FolderGit2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { ReactorCanvas } from './components/ReactorCanvas';
import { CustomCursor } from './components/CustomCursor';
import { PortalIntro } from './components/PortalIntro';
import { PortraitFrame } from './components/PortraitFrame';
import { CommandPalette, type EasterEggKey } from './components/CommandPalette';
import { CaseStudyModal } from './components/CaseStudyModal';
import { EasterEggPanel } from './components/EasterEggPanel';
import { ContactSection } from './components/ContactSection';
import { siteConfig } from './data/siteConfig';
import { projects } from './data/projects';
import { journeyMilestones } from './data/journey';
import { contentEn } from './data/content.en';
import { contentBn } from './data/content.bn';
import type { Language, ProjectItem, StatusKind } from './types';

const SESSION_INTRO_KEY = 'doomsday_intro_seen_v1';
const SESSION_LANG_KEY = 'doomsday_lang_v1';

function detectInitialLightweight(): boolean {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = window.innerWidth < 768;
  const lowCores = (navigator.hardwareConcurrency || 4) <= 4;
  return reduced || (isSmall && lowCores);
}

function getStatusBadgeClass(status: StatusKind): string {
  switch (status) {
    case 'Completed':
      return 'border-energy/60 bg-reactor/20 text-energy';
    case 'In Progress':
      return 'border-reactor/70 bg-emeraldDeep/40 text-frost';
    case 'Learning':
      return 'border-gunmetal bg-obsidian text-frost';
    case 'Planned Concept':
    default:
      return 'border-gunmetal bg-obsidian/80 text-silver';
  }
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* Masked line reveal. The outer span watches the viewport so the hidden text still triggers. */
function Reveal({ children, className = '', delay = 0 }: { children: string; className?: string; delay?: number }) {
  return (
    <motion.span className="reveal-mask" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.span
        className={`block ${className}`}
        variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* Giant title with a hollow echo that drifts sideways as you scroll */
function SceneTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-28%']);

  return (
    <div ref={ref} className="relative mb-12 md:mb-20">
      <motion.span
        aria-hidden="true"
        style={{ x: reduced ? 0 : x }}
        className="type-colossal outline-text pointer-events-none block whitespace-nowrap opacity-50"
      >
        {title}
      </motion.span>
      <h2 className="type-giant relative -mt-[0.45em]">
        <Reveal className="metallic-text">{title}</Reveal>
      </h2>
      {subtitle && <p className="type-body mt-6">{subtitle}</p>}
    </div>
  );
}

function HeroStage({
  name,
  headline,
  primaryCta,
  secondaryCta,
  scrollHint,
  showReactor,
  lightweight,
  onWebGLStatus,
}: {
  name: string;
  headline: string;
  primaryCta: string;
  secondaryCta: string;
  scrollHint: string;
  showReactor: boolean;
  lightweight: boolean;
  onWebGLStatus: (available: boolean) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const reactorScale = useTransform(scrollYProgress, [0, 1], [1, 1.7]);
  const reactorFade = useTransform(scrollYProgress, [0.55, 1], [1, 0.15]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const copyFade = useTransform(scrollYProgress, [0.5, 0.9], [1, 0]);

  return (
    <section id="hero" ref={ref} className="sticky-track -mt-16">
      <div className="sticky-stage isolate">
        <div className="floor-grid" aria-hidden="true" />
        <div className="pool pool-center" aria-hidden="true" />
        <motion.div
          className="absolute inset-0 -z-10 lg:left-[28%]"
          style={reduced ? undefined : { scale: reactorScale, opacity: reactorFade }}
        >
          {showReactor && (
            <ReactorCanvas activating={false} lightweight={lightweight} onWebGLStatus={onWebGLStatus} />
          )}
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent"
          aria-hidden="true"
        />

        <div className="shell flex h-full flex-col justify-end pb-28 pt-20 md:pb-16">
          <motion.h1 className="type-colossal max-w-[6em]" style={reduced ? undefined : { y: nameY }}>
            <Reveal className="metallic-text">{name}</Reveal>
          </motion.h1>
          <motion.div
            className="mt-6 grid items-end gap-7 lg:grid-cols-12"
            style={reduced ? undefined : { y: copyY, opacity: copyFade }}
          >
            <p className="type-lead lg:col-span-7">{headline}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end">
              <a href="#concepts" className="btn-reactor">{primaryCta}</a>
              <a href="#journey" className="btn-quiet">{secondaryCta}</a>
            </div>
          </motion.div>
          <a href="#about" className="mt-8 hidden items-center gap-2 text-sm text-silver hover:text-energy lg:inline-flex">
            <ArrowDown className="h-4 w-4" />
            <span>{scrollHint}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function PhilosophyStage({ title, primary, secondary }: { title: string; primary: string; secondary: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.82, 1]);
  const fade = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);
  const beam = useTransform(scrollYProgress, [0, 0.7], [0, 1]);

  return (
    <section ref={ref} className="sticky-track">
      <div className="sticky-stage isolate text-center">
        <div className="pool pool-center" aria-hidden="true" />
        <div className="shell">
          <p className="mb-6 text-base text-energy">{title}</p>
          <motion.blockquote className="type-lead md:text-7xl" style={reduced ? undefined : { scale }}>
            <span className="metallic-text">“{primary}”</span>
          </motion.blockquote>
          <motion.div className="horizon my-8" style={reduced ? undefined : { scaleX: beam }} />
          <motion.p className="type-body mx-auto" style={reduced ? undefined : { opacity: fade }}>
            {secondary}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_LANG_KEY);
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [showPortal, setShowPortal] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_INTRO_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [lightweight, setLightweight] = useState<boolean>(() => detectInitialLightweight());
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeEasterEgg, setActiveEasterEgg] = useState<EasterEggKey | null>(null);
  const [overrideFlash, setOverrideFlash] = useState(false);
  const overrideTimerRef = useRef<number | null>(null);
  const [expandedSkill, setExpandedSkill] = useState<string | null>('ai-tools');
  const [selectedExploring, setSelectedExploring] = useState<string>('ai');

  const t = lang === 'en' ? contentEn : contentBn;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      sessionStorage.setItem(SESSION_LANG_KEY, lang);
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, [lang]);

  // Global Ctrl/Cmd + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (overrideTimerRef.current !== null) {
        window.clearTimeout(overrideTimerRef.current);
      }
    };
  }, []);

  const handlePortalComplete = () => {
    setShowPortal(false);
    try {
      sessionStorage.setItem(SESSION_INTRO_KEY, '1');
    } catch {
      // Ignore
    }
  };

  const handleReplayIntro = () => {
    setActiveEasterEgg(null);
    setCommandOpen(false);
    setShowPortal(true);
  };

  const handleToggleLang = () => setLang((prev) => (prev === 'en' ? 'bn' : 'en'));

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTriggerEasterEgg = (key: EasterEggKey) => {
    setActiveEasterEgg(key);
    if (key === 'override') {
      if (overrideTimerRef.current !== null) {
        window.clearTimeout(overrideTimerRef.current);
      }
      setOverrideFlash(true);
      overrideTimerRef.current = window.setTimeout(() => {
        setOverrideFlash(false);
        overrideTimerRef.current = null;
      }, 3200);
    }
  };

  const activeExploringObj =
    t.exploring.items.find((item) => item.id === selectedExploring) || t.exploring.items[0];

  const webglStatusText = !webglAvailable
    ? 'SVG/CSS Fallback'
    : lightweight
      ? 'WebGL (Lightweight)'
      : 'WebGL (Standard)';

  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-screen bg-obsidian text-frost ${overrideFlash ? 'protocol-override-scan' : ''}`}>
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-energy focus:bg-obsidian focus:px-4 focus:py-2 focus:text-sm focus:text-frost"
        >
          {t.skipToContent}
        </a>

        {/* Subtle grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Desktop custom cursor */}
        <CustomCursor />

        {/* Opening 3D Reactor Portal */}
        <AnimatePresence>
          {showPortal && (
            <PortalIntro
              t={t.portal}
              lightweight={lightweight}
              onComplete={handlePortalComplete}
              onWebGLStatus={setWebglAvailable}
            />
          )}
        </AnimatePresence>

        {/* Top Scroll Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed left-0 right-0 top-0 z-40 h-[2px] bg-gradient-to-r from-emeraldDeep via-reactor to-energy"
          aria-hidden="true"
        />

        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-gradient-to-b from-obsidian via-obsidian/80 to-transparent">
          <div className="shell flex h-16 items-center justify-between gap-3">
            <a href="#hero" className="inline-flex items-center gap-3 text-frost">
              <BrandMark size={30} />
              <span className="font-display text-xl font-bold uppercase">{siteConfig.identity.name}</span>
            </a>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
              {[
                { id: 'about', label: t.nav.about },
                { id: 'skills', label: t.nav.skills },
                { id: 'concepts', label: t.nav.concepts },
                { id: 'journey', label: t.nav.journey },
                { id: 'contact', label: t.nav.contact },
              ].map((link) => (
                <a key={link.id} href={`#${link.id}`} className="text-sm text-silver transition-colors hover:text-energy">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleToggleLang}
                aria-label={t.nav.langToggleLabel}
                className="min-h-[44px] px-2 text-sm text-frost hover:text-energy"
              >
                {t.nav.langToggle}
              </button>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label={t.commandPalette.title}
                className="hidden min-h-[44px] items-center gap-1.5 text-sm text-silver hover:text-frost md:inline-flex"
              >
                <Command className="h-4 w-4 text-energy" />
                <span>K</span>
              </button>
            </div>
          </div>
        </header>

        <main id="main-content">
          <HeroStage
            name={t.hero.name}
            headline={t.hero.headline}
            primaryCta={t.hero.primaryCta}
            secondaryCta={t.hero.secondaryCta}
            scrollHint={t.hero.scrollHint}
            showReactor={!showPortal}
            lightweight={lightweight}
            onWebGLStatus={setWebglAvailable}
          />

          {/* Opening statement and hero portrait */}
          <section className="scene scene-clip">
            <div className="pool pool-right" aria-hidden="true" />
            <div className="shell grid items-center gap-14 lg:grid-cols-12">
              <p className="type-lead lg:col-span-7">{t.hero.description}</p>
              <div className="ml-auto w-[85%] max-w-[420px] lg:col-span-4 lg:col-start-9 lg:w-full">
                <PortraitFrame
                  src={siteConfig.media.heroPortrait}
                  alt={siteConfig.identity.name}
                  label={t.hero.portraitLabel}
                  hint={t.hero.portraitHint}
                />
              </div>
            </div>
          </section>

          <div className="horizon" aria-hidden="true" />

          {/* About */}
          <section id="about" className="scene scene-clip">
            <div className="pool pool-left" aria-hidden="true" />
            <div className="shell">
              <SceneTitle title={t.about.title} />
              <p className="type-lead max-w-5xl">
                <span className="text-energy">“</span>{t.about.lead}<span className="text-energy">”</span>
              </p>
              <div className="mt-16 grid items-start gap-12 lg:grid-cols-12">
                <div className="w-[80%] max-w-[360px] lg:col-span-4 lg:w-full">
                  <PortraitFrame
                    src={siteConfig.media.aboutPortrait}
                    alt={`${siteConfig.identity.name} portrait`}
                    label={t.about.portraitLabel}
                    hint={t.about.portraitHint}
                  />
                  <div className="hairline mt-6 pt-4 text-base text-silver">
                    <p className="text-frost">{t.about.metaRole}</p>
                    <p>{t.about.metaFocus}</p>
                    <p className="text-energy">{t.about.metaLocation}</p>
                  </div>
                </div>
                <div className="space-y-7 lg:col-span-6 lg:col-start-6 lg:pt-24">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="type-body">{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills: open editorial rows */}
          <section id="skills" className="scene scene-deep scene-clip">
            <div className="pool pool-right" aria-hidden="true" />
            <div className="shell">
              <SceneTitle title={t.skills.title} subtitle={t.skills.subtitle} />
              <div className="hairline-bottom">
                {t.skills.items.map((skill) => {
                  const isOpen = expandedSkill === skill.id;
                  return (
                    <article key={skill.id} className="editorial-row" data-open={isOpen}>
                      <button
                        type="button"
                        onClick={() => setExpandedSkill(isOpen ? null : skill.id)}
                        aria-expanded={isOpen}
                        className="grid w-full gap-4 text-left lg:grid-cols-12"
                      >
                        <span className="flex items-start justify-between gap-4 lg:col-span-6">
                          <span className="row-title">{skill.title}</span>
                          <ChevronDown className={`mt-2 h-6 w-6 shrink-0 text-energy transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </span>
                        <span className="block lg:col-span-5 lg:col-start-8">
                          <span className="block text-sm text-energy">{skill.code} / {skill.stage}</span>
                          <span className="type-body mt-2 block">{skill.summary}</span>
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden lg:ml-[58.33%]"
                          >
                            {skill.focusPoints.map((point) => (
                              <li key={point} className="flex gap-4 pt-3 text-base text-frost">
                                <span className="mt-3 h-px w-6 shrink-0 bg-energy" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Concepts: alternating magazine spreads */}
          <section id="concepts" className="scene scene-clip">
            <div className="pool pool-left" aria-hidden="true" />
            <div className="shell">
              <SceneTitle title={t.concepts.title} subtitle={t.concepts.subtitle} />
              {projects.map((project, index) => (
                <article key={project.id} className="hairline grid gap-8 py-16 md:py-28 lg:grid-cols-12">
                  <h3 className={`type-colossal break-words lg:col-span-12 ${index % 2 ? 'text-right' : ''}`}>
          
