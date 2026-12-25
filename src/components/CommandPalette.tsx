import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  Compass,
  Cpu,
  Globe,
  MapPin,
  RotateCcw,
  ScrollText,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { contentEn } from '../data/content.en';

export type EasterEggKey = 'override' | 'status' | 'ctg' | 'log';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  t: typeof contentEn;
  onNavigate: (id: string) => void;
  onToggleLang: () => void;
  onReplayIntro: () => void;
  onToggleLightweight: () => void;
  onTriggerEasterEgg: (key: EasterEggKey) => void;
}

interface CmdItem {
  id: string;
  label: string;
  group: 'navigation' | 'system' | 'easterEggs';
  icon: typeof Compass;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  t,
  onNavigate,
  onToggleLang,
  onReplayIntro,
  onToggleLightweight,
  onTriggerEasterEgg,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CmdItem[] = useMemo(
    () => [
      { id: 'hero', label: 'Hero — Digital Identity', group: 'navigation', icon: Compass, run: () => onNavigate('hero') },
      { id: 'about', label: t.nav.about, group: 'navigation', icon: Compass, run: () => onNavigate('about') },
      { id: 'skills', label: t.nav.skills, group: 'navigation', icon: Compass, run: () => onNavigate('skills') },
      { id: 'concepts', label: t.nav.concepts, group: 'navigation', icon: Compass, run: () => onNavigate('concepts') },
      { id: 'journey', label: t.nav.journey, group: 'navigation', icon: Compass, run: () => onNavigate('journey') },
      { id: 'exploring', label: t.exploring.title, group: 'navigation', icon: Compass, run: () => onNavigate('exploring') },
      { id: 'contact', label: t.nav.contact, group: 'navigation', icon: Compass, run: () => onNavigate('contact') },
      { id: 'lang', label: t.commandPalette.actions.toggleLang, group: 'system', icon: Globe, run: onToggleLang },
      { id: 'replay', label: t.commandPalette.actions.replayIntro, group: 'system', icon: RotateCcw, run: onReplayIntro },
      { id: 'perf', label: t.commandPalette.actions.togglePerf, group: 'system', icon: Cpu, run: onToggleLightweight },
      { id: 'override', label: t.commandPalette.actions.override, group: 'easterEggs', icon: ShieldAlert, run: () => onTriggerEasterEgg('override') },
      { id: 'status', label: t.commandPalette.actions.status, group: 'easterEggs', icon: Cpu, run: () => onTriggerEasterEgg('status') },
      { id: 'ctg', label: t.commandPalette.actions.ctg, group: 'easterEggs', icon: MapPin, run: () => onTriggerEasterEgg('ctg') },
      { id: 'log', label: t.commandPalette.actions.log, group: 'easterEggs', icon: ScrollText, run: () => onTriggerEasterEgg('log') },
    ],
    [t, onNavigate, onToggleLang, onReplayIntro, onToggleLightweight, onTriggerEasterEgg]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, filtered, activeIndex, onClose]);

  const groupLabels = t.commandPalette.groups;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-shadow/80 p-3 backdrop-blur-sm sm:items-start sm:p-6 sm:pt-[12vh]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.commandPalette.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-gunmetal bg-titanium shadow-2xl chamfer"
          >
            <div className="flex items-center gap-3 border-b border-gunmetal px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-energy" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent text-base text-frost placeholder:text-silver/60 focus:outline-none"
                aria-label={t.commandPalette.placeholder}
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-gunmetal text-silver transition-colors hover:border-energy/50 hover:text-frost"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-silver">
                  {t.commandPalette.empty}
                </p>
              ) : (
                (['navigation', 'system', 'easterEggs'] as const).map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (!groupItems.length) return null;
                  return (
                    <div key={group} className="mb-2">
                      <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver/75">
                        {groupLabels[group]}
                      </p>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.indexOf(item);
                        const isActive = globalIndex === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={() => {
                              item.run();
                              onClose();
                            }}
                            className={`flex min-h-[44px] w-full items-center gap-3 px-3 py-2.5 text-left text-base transition-colors ${
                              isActive
                                ? 'bg-reactor/25 text-frost'
                                : 'text-silver hover:bg-obsidian/60 hover:text-frost'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                item.group === 'easterEggs' ? 'text-energy' : 'text-silver'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                            {item.group === 'easterEggs' && (
                              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-energy/80">
                                CMD
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-gunmetal bg-obsidian/60 px-4 py-2.5 font-mono text-[11px] text-silver/80">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3.5 w-3.5 text-energy" />
                {t.commandPalette.title}
              </span>
              <span className="hidden sm:inline">{t.commandPalette.hint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
