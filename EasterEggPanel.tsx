import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, MapPin, ScrollText, ShieldAlert, X } from 'lucide-react';
import type { EasterEggKey } from './CommandPalette';
import type { contentEn } from '../data/content.en';

interface EasterEggPanelProps {
  active: EasterEggKey | null;
  t: typeof contentEn.easterEggs;
  webglLabel: string;
  onClose: () => void;
}

export function EasterEggPanel({ active, t, webglLabel, onClose }: EasterEggPanelProps) {
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onClose]);

  const iconMap = {
    override: ShieldAlert,
    status: Cpu,
    ctg: MapPin,
    log: ScrollText,
  };

  return (
    <AnimatePresence>
      {active && (
        <motion.aside
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-md border border-energy/50 bg-obsidian/95 p-5 shadow-emerald backdrop-blur-md md:bottom-8 md:left-auto md:right-8 chamfer-sm"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {(() => {
                const Icon = iconMap[active];
                return <Icon className="h-4 w-4 text-energy" />;
              })()}
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-energy">
                {active === 'override' && t.overrideTitle}
                {active === 'status' && t.statusTitle}
                {active === 'ctg' && t.ctgTitle}
                {active === 'log' && t.logTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-silver transition-colors hover:text-frost"
              aria-label={t.dismiss}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 text-sm leading-relaxed text-frost/90">
            {active === 'override' && <p>{t.overrideDesc}</p>}
            {active === 'ctg' && <p>{t.ctgDesc}</p>}
            {active === 'status' && (
              <dl className="space-y-2">
                {t.statusItems.map((item, idx) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between border-b border-gunmetal/70 pb-1.5 text-sm"
                  >
                    <dt className="text-silver">{item.label}</dt>
                    <dd className="font-mono text-xs text-frost">
                      {idx === 3 ? webglLabel : item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {active === 'log' && (
              <ul className="space-y-2">
                {t.logEntries.map((entry, idx) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] text-energy">0{idx + 1}</span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
