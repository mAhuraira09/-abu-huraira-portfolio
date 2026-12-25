import { User } from 'lucide-react';

interface PortraitFrameProps {
  src: string;
  alt: string;
  label: string;
  hint: string;
  aspectClass?: string;
}

export function PortraitFrame({
  src,
  alt,
  label,
  hint,
  aspectClass = 'aspect-[4/5]',
}: PortraitFrameProps) {
  return (
    <div className="relative group">
      {/* Subtle emerald atmospheric rim behind frame */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-2xl opacity-45 blur-2xl transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background:
            'radial-gradient(circle at 75% 22%, rgba(57, 255, 136, 0.24), rgba(6, 61, 38, 0.16) 48%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className={`relative ${aspectClass} w-full overflow-hidden border border-gunmetal bg-titanium chamfer`}
      >
        {src ? (
          <>
            <img
              src={src}
              alt={alt}
              loading="eager"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* Non-destructive cinematic emerald rim vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,11,11,0.08) 0%, transparent 45%, rgba(8,11,11,0.72) 100%), radial-gradient(circle at 82% 18%, rgba(57,255,136,0.14), transparent 42%)',
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-titanium via-obsidian to-shadow p-6 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-gunmetal bg-obsidian/80 shadow-reactor">
              <User className="h-9 w-9 text-silver/70" strokeWidth={1.35} />
            </div>
            <p className="font-mono text-xs tracking-[0.22em] text-energy/90">{label}</p>
            <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-silver">{hint}</p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-silver/70">
              <span className="h-1.5 w-1.5 rounded-full bg-reactor" />
              <span>Original Identity Preserved</span>
            </div>
          </div>
        )}

        {/* Technical corner crosshairs */}
        <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-silver/50" aria-hidden="true">
          +
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] text-silver/50" aria-hidden="true">
          +
        </span>
      </div>
    </div>
  );
}
