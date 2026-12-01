import React, { useRef, useState } from 'react';

interface HudCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'cyan' | 'violet' | 'magenta' | 'mustard' | 'teal' | 'coral' | 'lilac' | 'mint' | 'pink' | 'yellow' | 'steel' | 'crimson';
  tone?: 'dark' | 'light';
  featured?: boolean;
  disableTilt?: boolean;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  ariaLabel?: string;
}

export const HudCard: React.FC<HudCardProps> = ({
  children,
  className = '',
  featured = false,
  disableTilt = false,
  onClick,
  role,
  tabIndex,
  onKeyDown,
  ariaLabel,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  const canTilt =
    !disableTilt &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6;
    const rx = -(py - 0.5) * 6;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      style={{
        transform: canTilt
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`
          : undefined,
        transition: tilt.hovering
          ? 'transform 130ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease',
      }}
      className={`group brushed-metal tactical-clip relative border ${
        featured ? 'border-[#ffc400]/65' : 'border-[#2d3640]'
      } transition-colors duration-200 hover:border-[#ffc400] ${
        onClick ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffc400]' : ''
      } ${className}`}
    >
      {/* Subtle tactical scanlines */}
      <div aria-hidden="true" className="tactical-scanlines pointer-events-none absolute inset-0 opacity-45" />

      {/* Yellow Corner Tactical Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#ffc400]/60 transition-colors group-hover:border-[#ffc400]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#ffc400]/60 transition-colors group-hover:border-[#ffc400]"
      />

      {/* Metallic Glare & Yellow Edge Light on Hover */}
      {canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,196,0,0.14), rgba(90,122,153,0.1) 42%, transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
