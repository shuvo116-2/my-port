import React, { useEffect, useRef } from 'react';

interface CrosshairCursorProps {
  enabled: boolean;
}

export const CrosshairCursor: React.FC<CrosshairCursorProps> = ({ enabled }) => {
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -120, y: -120 };
    const current = { x: -120, y: -120 };
    let hovering = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      hovering = Boolean(
        el?.closest('a, button, input, textarea, [role="button"], [tabindex="0"]')
      );
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.24;
      current.y += (target.y - current.y) * 0.24;
      if (reticleRef.current) {
        const scale = hovering ? 1.35 : 1;
        const rotate = hovering ? 45 : 0;
        reticleRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85] overflow-hidden">
      <div
        ref={reticleRef}
        className="fixed top-0 left-0 h-7 w-7 will-change-transform transition-transform duration-75"
      >
        {/* Outer precision reticle brackets */}
        <span className="absolute top-0 left-0 h-2 w-2 border-t-[1.5px] border-l-[1.5px] border-[#ffc400]" />
        <span className="absolute top-0 right-0 h-2 w-2 border-t-[1.5px] border-r-[1.5px] border-[#ffc400]" />
        <span className="absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] border-[#ffc400]" />
        <span className="absolute right-0 bottom-0 h-2 w-2 border-r-[1.5px] border-b-[1.5px] border-[#ffc400]" />

        {/* Crosshair ticks */}
        <span className="absolute top-1/2 left-1/2 h-[1px] w-3 -translate-x-1/2 -translate-y-1/2 bg-[#ffc400]" />
        <span className="absolute top-1/2 left-1/2 h-3 w-[1px] -translate-x-1/2 -translate-y-1/2 bg-[#ffc400]" />
      </div>
    </div>
  );
};
