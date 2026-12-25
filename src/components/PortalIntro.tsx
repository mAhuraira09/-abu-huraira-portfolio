import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FastForward } from 'lucide-react';
import { ReactorCanvas } from './ReactorCanvas';
import { BrandMark } from './BrandMark';
import { siteConfig } from '../data/siteConfig';
import type { contentEn } from '../data/content.en';

interface PortalIntroProps {
  t: typeof contentEn.portal;
  lightweight: boolean;
  onComplete: () => void;
  onWebGLStatus: (available: boolean) => void;
}

export function PortalIntro({ t, lightweight, onComplete, onWebGLStatus }: PortalIntroProps) {
  const [activating, setActivating] = useState(false);
  const timerRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const finishSafely = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onComplete();
  }, [onComplete]);

  const handleInitialize = () => {
    if (activating || completedRef.current) return;
    setActivating(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 350 : 2850;
    timerRef.current = window.setTimeout(() => {
      finishSafely();
    }, delay);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishSafely();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [finishSafely]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-shadow text-frost"
      role="dialog"
      aria-modal="true"
      aria-label="Project Doomsday Reactor Portal"
    >
      {/* Background atmospheric depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(6, 61, 38, 0.32) 0%, rgba(8, 11, 11, 0.65) 48%, #050707 82%)',
        }}
        aria-hidden="true"
      />

      {/* 3D Energy Reactor */}
      <div className="absolute inset-0">
        <ReactorCanvas
          activating={activating}
          lightweight={lightweight}
          onWebGLStatus={onWebGLStatus}
        />
      </div>

      {/* Expanding emerald portal aperture overlay on activation */}
      {activating && (
        <motion.div
          initial={{ opacity: 0, scale: 0.25 }}
          animate={{ opacity: [0, 0.85, 1], scale: [0.25, 2.2, 5.5] }}
          transition={{ duration: 2.2, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
          className="pointer-events-none fixed left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, #E6F2E9 0%, rgba(57,255,136,0.75) 28%, rgba(6,61,38,0.4) 58%, transparent 78%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <div className="flex items-center gap-3">
          <BrandMark size={30} />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver">
            {siteConfig.identity.sectorCode} // READY
          </span>
        </div>

        <button
          type="button"
          onClick={finishSafely}
          className="inline-flex min-h-[40px] items-center gap-2 border border-gunmetal bg-obsidian/70 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-silver backdrop-blur-sm transition-colors hover:border-energy/60 hover:text-frost chamfer-sm"
        >
          <span>{t.skipBtn}</span>
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center/Bottom activation prompt */}
      <motion.div
        animate={activating ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-10 text-center sm:pb-14"
      >
        <div className="mb-3 inline-flex items-center gap-2 border border-gunmetal/80 bg-obsidian/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-energy">
          <span className="h-1.5 w-1.5 rounded-full bg-energy animate-pulse" />
          <span>{activating ? t.activating : t.badge}</span>
        </div>

        <h1 className="font-display text-5xl font-extrabold uppercase tracking-[0.06em] metallic-text sm:text-7xl">
          {t.title}
        </h1>

        <p className="mt-3 max-w-md text-base text-silver sm:text-lg">
          {t.subtitle}
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={handleInitialize}
            disabled={activating}
            className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-energy/80 bg-reactor/25 px-7 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-frost shadow-emerald transition-all hover:bg-reactor/45 hover:shadow-[0_0_32px_-4px_rgba(57,255,136,0.45)] disabled:opacity-60 sm:w-auto chamfer-sm"
          >
            <span>{t.initBtn}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {lightweight && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-silver/65">
            {t.fallbackNote}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
