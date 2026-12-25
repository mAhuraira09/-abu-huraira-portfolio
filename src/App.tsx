import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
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
        <header className="sticky top-0 z-30 border-b border-gunmetal/60 bg-obsidian/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16">
            <a
              href="#hero"
              className="inline-flex items-center gap-3 text-frost transition-opacity hover:opacity-90"
            >
              <BrandMark size={30} />
              <span className="font-display text-lg font-bold uppercase tracking-[0.14em] sm:text-xl">
                {siteConfig.identity.name}
              </span>
            </a>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
              {[
                { id: 'about', label: t.nav.about },
                { id: 'skills', label: t.nav.skills },
                { id: 'concepts', label: t.nav.concepts },
                { id: 'journey', label: t.nav.journey },
                { id: 'contact', label: t.nav.contact },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:text-energy"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleLang}
                aria-label={t.nav.langToggleLabel}
                className="inline-flex min-h-[38px] items-center border border-gunmetal bg-titanium px-3 py-1.5 font-mono text-xs tracking-[0.12em] text-frost transition-colors hover:border-energy/60 hover:text-energy chamfer-sm"
              >
                {t.nav.langToggle}
              </button>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label={t.commandPalette.title}
                className="hidden min-h-[38px] items-center gap-2 border border-gunmetal bg-titanium px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-silver transition-colors hover:border-energy/60 hover:text-frost md:inline-flex chamfer-sm"
              >
                <Command className="h-3.5 w-3.5 text-energy" />
                <span>K</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content — generous mobile bottom padding so dock never overlaps content or footer */}
        <main id="main-content" className="pb-28 md:pb-0">
          {/* 01. HERO */}
          <section
            id="hero"
            className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] items-center px-5 py-12 sm:px-8 md:py-20 lg:px-16"
          >
            <div
              className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #063D26 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-energy">
                  <span className="h-1.5 w-1.5 rounded-full bg-energy" />
                  <span>{t.hero.eyebrow}</span>
                </p>

                <h1 className="mt-4 font-display text-[54px] font-extrabold uppercase leading-[0.94] tracking-[0.04em] metallic-text sm:text-[78px] lg:text-[104px]">
                  {t.hero.name}
                </h1>

                <p className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-wide text-frost sm:text-3xl lg:text-[34px]">
                  {t.hero.headline}
                </p>

                <p className="mt-5 max-w-xl text-base text-silver sm:text-lg">
                  {t.hero.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#concepts"
                    className="inline-flex min-h-[50px] items-center justify-center border border-energy/80 bg-reactor/25 px-7 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-frost shadow-emerald transition-colors hover:bg-reactor/45 chamfer-sm"
                  >
                    {t.hero.primaryCta}
                  </a>
                  <a
                    href="#journey"
                    className="inline-flex min-h-[50px] items-center justify-center border border-gunmetal bg-titanium px-7 py-3 font-mono text-xs uppercase tracking-[0.18em] text-silver transition-colors hover:border-energy/50 hover:text-frost chamfer-sm"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>

                <a
                  href="#about"
                  className="mt-10 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-silver/75 transition-colors hover:text-energy lg:inline-flex"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                  <span>{t.hero.scrollHint}</span>
                </a>
              </div>

              <div className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[420px]">
                <PortraitFrame
                  src={siteConfig.media.heroPortrait}
                  alt={siteConfig.identity.name}
                  label={t.hero.portraitLabel}
                  hint={t.hero.portraitHint}
                />
              </div>
            </div>
          </section>

          {/* 02. ABOUT ME */}
          <section
            id="about"
            className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
          >
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="mx-auto w-full max-w-[320px] lg:col-span-4 lg:max-w-none">
                <PortraitFrame
                  src={siteConfig.media.aboutPortrait}
                  alt={`${siteConfig.identity.name} portrait`}
                  label={t.about.portraitLabel}
                  hint={t.about.portraitHint}
                />
                <div className="mt-5 border border-gunmetal bg-titanium/70 p-4 font-mono text-xs text-silver chamfer-sm">
                  <p className="text-frost">{t.about.metaRole}</p>
                  <p className="mt-1">{t.about.metaFocus}</p>
                  <p className="mt-2 text-energy/90">{t.about.metaLocation}</p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">
                  {t.about.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
                  {t.about.title}
                </h2>
                <p className="mt-6 border-l-2 border-reactor pl-5 font-display text-2xl font-medium text-frost sm:text-3xl">
                  “{t.about.lead}”
                </p>

                <div className="mt-8 space-y-5 text-base text-silver sm:text-lg">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 03. SKILLS & FOCUS AREAS */}
          <section
            id="skills"
            className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">
                {t.skills.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
                {t.skills.title}
              </h2>
              <p className="mt-4 text-base text-silver">{t.skills.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {t.skills.items.map((skill) => {
                const isOpen = expandedSkill === skill.id;
                return (
                  <article
                    key={skill.id}
                    className="border border-gunmetal bg-titanium/70 transition-colors hover:border-reactor/70 chamfer-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedSkill(isOpen ? null : skill.id)}
                      aria-expanded={isOpen}
                      className="flex w-full flex-col p-6 text-left"
                    >
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver/80">
                          {skill.code}
                        </span>
                        <span className="border border-gunmetal bg-obsidian px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-energy">
                          {skill.stage}
                        </span>
                      </div>

                      <div className="mt-4 flex w-full items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-frost sm:text-[26px]">
                          {skill.title}
                        </h3>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-silver transition-transform ${
                            isOpen ? 'rotate-180 text-energy' : ''
                          }`}
                        />
                      </div>

                      <p className="mt-3 text-base text-silver">{skill.summary}</p>
                    </button>

                    {isOpen && (
                      <div className="border-t border-gunmetal/70 bg-obsidian/55 px-6 py-4">
                        <ul className="space-y-2 text-sm text-frost/90">
                          {skill.focusPoints.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-reactor" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* 04. SELECTED CONCEPTS / CONCEPT LAB */}
          <section
            id="concepts"
            className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">
                {t.concepts.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
                {t.concepts.title}
              </h2>
              <p className="mt-4 text-base text-silver">{t.concepts.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between border border-gunmetal bg-titanium/70 p-6 transition-colors hover:border-reactor/80 sm:p-8 chamfer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-silver">
                        {project.type[lang]}
                      </span>
                      <span
                        className={`border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] ${getStatusBadgeClass(
                          project.status
                        )}`}
                      >
                        {project.statusLabel[lang]}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-wide text-frost sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-base text-silver">{project.summary[lang]}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech.name}
                          className="border border-gunmetal bg-obsidian px-3 py-1 font-mono text-xs text-frost/85"
                        >
                          {tech.name} · <span className="text-silver">{tech.stage}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-gunmetal/70 pt-5">
                    {project.caseStudy ? (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[46px] items-center justify-center border border-energy/70 bg-reactor/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-frost transition-colors hover:bg-reactor/40 chamfer-sm"
                      >
                        {t.concepts.viewCaseStudy}
                      </button>
                    ) : (
                      <p className="font-mono text-xs text-silver/80">{t.concepts.plannedNotice}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 border border-gunmetal bg-obsidian/70 px-5 py-4 font-mono text-xs text-silver chamfer-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-reactor animate-pulse" />
              <span>{t.concepts.archiveBanner}</span>
            </div>
          </section>

          {/* 05. MY JOURNEY */}
          <section
            id="journey"
            className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
          >
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">
                  {t.journey.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
                  {t.journey.title}
                </h2>
                <p className="mt-4 text-base text-silver">{t.journey.subtitle}</p>
              </div>

              <div className="relative space-y-6 border-l border-gunmetal pl-6 sm:pl-8 lg:col-span-8">
                {journeyMilestones.map((m) => (
                  <article
                    key={m.id}
                    className="relative border border-gunmetal bg-titanium/65 p-5 sm:p-6 chamfer-sm"
                  >
                    <span
                      className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border border-obsidian bg-reactor sm:-left-[39px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-energy">
                        {m.order}
                        {m.date ? ` // ${m.date}` : ''}
                      </span>
                      <span
                        className={`border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] ${getStatusBadgeClass(
                          m.status
                        )}`}
                      >
                        {t.journey.statusMap[m.status]}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold uppercase tracking-wide text-frost sm:text-3xl">
                      {m.title[lang]}
                    </h3>
                    <p className="mt-2 text-base text-silver">{m.description[lang]}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 06. CURRENTLY EXPLORING */}
          <section
            id="exploring"
            className="mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-20 sm:px-8 md:py-28 lg:px-16"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-energy">
                {t.exploring.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-[0.04em] metallic-text sm:text-6xl">
                {t.exploring.title}
              </h2>
              <p className="mt-4 text-base text-silver">{t.exploring.subtitle}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {t.exploring.items.map((item) => {
                const active = item.id === activeExploringObj.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedExploring(item.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors chamfer-sm ${
                      active
                        ? 'border-energy/80 bg-reactor/25 text-frost shadow-emerald'
                        : 'border-gunmetal bg-titanium text-silver hover:border-reactor/70 hover:text-frost'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-l-2 border-energy bg-titanium/70 px-5 py-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-energy">
                {activeExploringObj.label}
              </p>
              <p className="mt-1.5 text-base text-frost/90">{activeExploringObj.note}</p>
            </div>
          </section>

          {/* 07. PERSONAL PHILOSOPHY */}
          <section className="relative mx-auto max-w-[1440px] border-t border-gunmetal/70 px-5 py-24 text-center sm:px-8 md:py-32 lg:px-16">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #0D8B49 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-4xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-energy">
                {t.philosophy.eyebrow} · {t.philosophy.title}
              </p>
              <blockquote className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-[0.03em] metallic-text sm:text-6xl lg:text-7xl">
                “{t.philosophy.primaryQuote}”
              </blockquote>
              <p className="mt-8 text-base text-silver sm:text-lg">{t.philosophy.secondaryQuote}</p>
            </div>
          </section>

          {/* 08. CONTACT */}
          <ContactSection t={t.contact} />
        </main>

        {/* Footer — extra bottom clearance on mobile for bottom dock */}
        <footer className="border-t border-gunmetal bg-shadow pb-28 md:pb-0">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-16">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <BrandMark size={30} />
                  <span className="font-display text-xl font-bold uppercase tracking-[0.14em] text-frost">
                    {siteConfig.identity.name}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-sm text-silver">{t.footer.tagline}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleReplayIntro}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-gunmetal bg-titanium px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-energy/60 hover:text-frost chamfer-sm"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.footer.replayIntro}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-gunmetal bg-titanium px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-frost transition-colors hover:border-energy/60 hover:text-energy chamfer-sm"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  <span>{t.footer.backToTop}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-2 border-t border-gunmetal/70 pt-6 font-mono text-xs text-silver/75 sm:flex-row">
              <p>© {new Date().getFullYear()} {t.footer.rights}</p>
              <p>{siteConfig.identity.sectorCode} · {lang === 'en' ? siteConfig.identity.locationEn : siteConfig.identity.locationBn}</p>
            </div>
          </div>
        </footer>

        {/* Mobile Bottom Dock — safe-area aware for Android & iOS */}
        <nav
          aria-label="Mobile quick navigation"
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-gunmetal bg-obsidian/95 px-2 pt-2 backdrop-blur-md safe-dock-pb md:hidden"
        >
          <div className="grid grid-cols-4 gap-1">
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded text-silver transition-colors active:text-energy"
            >
              <Compass className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-wide">{t.dock.explore}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('concepts')}
              className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded text-silver transition-colors active:text-energy"
            >
              <FolderGit2 className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-wide">{t.dock.concepts}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded text-silver transition-colors active:text-energy"
            >
              <Mail className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-wide">{t.dock.contact}</span>
            </button>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded text-energy transition-colors"
            >
              <Command className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-wide">{t.dock.commands}</span>
            </button>
          </div>
        </nav>

        {/* Overlays */}
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          t={t}
          onNavigate={handleNavigate}
          onToggleLang={handleToggleLang}
          onReplayIntro={handleReplayIntro}
          onToggleLightweight={() => setLightweight((prev) => !prev)}
          onTriggerEasterEgg={handleTriggerEasterEgg}
        />

        <CaseStudyModal
          project={activeProject}
          lang={lang}
          labels={t.concepts.caseStudyLabels}
          onClose={() => setActiveProject(null)}
        />

        <EasterEggPanel
          active={activeEasterEgg}
          t={t.easterEggs}
          webglLabel={webglStatusText}
          onClose={() => setActiveEasterEgg(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
