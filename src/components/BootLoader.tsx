import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OperativeCrest } from './ui/OperativeCrest';

interface BootLoaderProps {
  reducedMotion: boolean;
  onComplete?: () => void;
}

export const BootLoader: React.FC<BootLoaderProps> = ({ reducedMotion, onComplete }) => {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 280);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
    onComplete?.();
  };

  const verified = progress >= 72;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          className="carbon-fiber fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080a] px-6 text-[#e8e8e8]"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="tactical-scanlines pointer-events-none fixed inset-0 opacity-60" />

          <div className="relative z-10 w-full max-w-md border border-[#2d3640] bg-[#14181d]/95 p-7 tactical-clip shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
            {/* Yellow tactical corners */}
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#ffc400]" />
            <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#ffc400]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#ffc400]" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#ffc400]" />

            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <OperativeCrest className="h-10 w-10" glow={verified} />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#5a7a99]">
                    DOSSIER // AUTHENTICATION
                  </div>
                  <div className="font-display text-lg font-bold tracking-wider text-[#e8e8e8] uppercase">
                    SHUVO
                  </div>
                </div>
              </div>
              <span className="border border-[#b3121f]/70 bg-[#b3121f]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#ff6b78]">
                CLASSIFIED
              </span>
            </div>

            <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-wider">
              <span className={verified ? 'text-[#ffc400]' : 'text-[#e8e8e8]'}>
                {verified
                  ? 'ACCESSING FILE... IDENTITY VERIFIED: SHUVO'
                  : 'ACCESSING FILE... VERIFYING BIOMETRICS'}
              </span>
              <span className="text-[#ffc400] tabular-nums">{progress}%</span>
            </div>

            {/* Signal-Yellow Progress Bar */}
            <div className="h-2.5 w-full overflow-hidden border border-[#2d3640] bg-[#07080a] p-0.5">
              <div
                className="h-full bg-[#ffc400] transition-[width] duration-75 shadow-[0_0_12px_rgba(255,196,0,0.75)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9ba8b5]">
              <span>24.3745° N // 88.6042° E</span>
              <button
                type="button"
                onClick={handleSkip}
                className="text-[#ffc400] underline decoration-[#ffc400]/40 underline-offset-4 transition-colors hover:text-[#e8e8e8]"
              >
                SKIP
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
