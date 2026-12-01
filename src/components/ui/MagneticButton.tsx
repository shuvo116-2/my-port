import React, { useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  onHoverChange?: (hovering: boolean) => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  onHoverChange,
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const isCoarseOrReduced =
    typeof window !== 'undefined' &&
    (window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isCoarseOrReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseEnter = () => onHoverChange?.(true);

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    onHoverChange?.(false);
  };

  const triggerRipple = (e: React.MouseEvent<HTMLElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev.slice(-3),
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    }
    onClick?.(e);
  };

  const variantClasses =
    variant === 'primary'
      ? 'border border-[#ffc400] bg-[#14181d] text-[#ffc400] hover:text-[#07080a]'
      : variant === 'secondary'
        ? 'border border-[#5a7a99] bg-[#14181d]/90 text-[#e8e8e8] hover:border-[#ffc400] hover:text-[#07080a]'
        : 'border border-[#2d3640] bg-[#0d1014]/90 text-[#e8e8e8] hover:border-[#ffc400] hover:text-[#07080a]';

  const baseClasses = `group/btn tactical-clip-sm relative inline-flex items-center justify-center overflow-hidden px-5 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 ${variantClasses} ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease'
        : 'transform 80ms linear, border-color 200ms ease',
  };

  const hoverSweep = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-[#ffc400] transition-transform duration-250 ease-out group-hover/btn:translate-x-0"
    />
  );

  const rippleLayer = ripples.map((r) => (
    <span
      key={r.id}
      aria-hidden="true"
      className="animate-ripple pointer-events-none absolute h-12 w-12 rounded-full bg-white/35"
      style={{ left: r.x, top: r.y }}
    />
  ));

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={triggerRipple}
        style={style}
        className={baseClasses}
      >
        {hoverSweep}
        {rippleLayer}
        <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-200 group-hover/btn:translate-x-0.5">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={triggerRipple}
      style={style}
      className={baseClasses}
    >
      {hoverSweep}
      {rippleLayer}
      <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-200 group-hover/btn:translate-x-0.5">
        {children}
      </span>
    </button>
  );
};
