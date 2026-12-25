import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');
      setHovered(Boolean(interactive));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block" aria-hidden="true">
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hovered ? 42 : 26,
          height: hovered ? 42 : 26,
          borderColor: hovered ? 'rgba(57, 255, 136, 0.7)' : 'rgba(137, 149, 141, 0.45)',
          transform: `translate(-50%, -50%) scale(${hovered ? 1.05 : 1})`,
        }}
      />
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-energy"
        style={{
          left: pos.x,
          top: pos.y,
          boxShadow: '0 0 10px rgba(57, 255, 136, 0.85)',
        }}
      />
    </div>
  );
}
