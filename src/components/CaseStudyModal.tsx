import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Language, ProjectItem } from '../types';
import type { contentEn } from '../data/content.en';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  lang: Language;
  labels: typeof contentEn.concepts.caseStudyLabels;
  onClose: () => void;
}

export function CaseStudyModal({ project, lang, labels, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  const study = project?.caseStudy?.[lang];

  return (
    <AnimatePresence>
      {project && study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-shadow/85 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} ${labels.badge}`}
        >
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden border border-gunmetal bg-obsidian shadow-2xl sm:chamfer"
          >
            <header className="flex items-start justify-between gap-4 border-b border-gunmetal bg-titanium/90 px-5 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-energy">
                  {labels.badge} · {project.statusLabel[lang]}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-frost sm:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-silver">{project.type[lang]}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gunmetal bg-obsidian text-silver transition-colors hover:border-energy/60 hover:text-frost chamfer-sm"
                aria-label={labels.close}
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-8 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <SectionBlock title={labels.overview} text={study.overview} />
              <SectionBlock title={labels.problem} text={study.problem} />

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-energy">
                  {labels.goals}
                </h3>
                <ul className="mt-3 space-y-2 text-base text-frost/90">
                  {study.goals.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-reactor" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <SectionBlock title={labels.research} text={study.research} />
              <SectionBlock title={labels.process} text={study.process} />
              <SectionBlock title={labels.design} text={study.designDirection} />

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-energy">
                  {labels.architecture}
                </h3>
                <ul className="mt-3 space-y-2 text-base text-frost/90">
                  {study.plannedArchitecture.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-silver" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-gunmetal bg-titanium/70 p-4 sm:p-5 chamfer-sm">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-energy">
                  {labels.outcome}
                </h3>
                <p className="mt-2 text-base text-frost/90">{study.outcomeStatus}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-energy">
                  {labels.lessons}
                </h3>
                <ul className="mt-3 space-y-2 text-base text-silver">
                  {study.lessonsLearned.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-reactor" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionBlock({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-energy">{title}</h3>
      <p className="mt-2 text-base text-frost/90">{text}</p>
    </div>
  );
}
