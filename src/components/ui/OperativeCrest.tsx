import React from 'react';

interface OperativeCrestProps {
  className?: string;
  glow?: boolean;
}

/**
 * Original angular hexagonal crest containing the letter "S" constructed
 * from PCB circuit traces and solder nodes.
 */
export const OperativeCrest: React.FC<OperativeCrestProps> = ({
  className = 'h-8 w-8',
  glow = false,
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={glow ? { filter: 'drop-shadow(0 0 10px rgba(255, 196, 0, 0.55))' } : undefined}
      aria-hidden="true"
    >
      {/* Outer angular hexagonal armor frame */}
      <polygon
        points="50,4 90,27 90,73 50,96 10,73 10,27"
        fill="#14181d"
        stroke="#ffc400"
        strokeWidth="3.5"
      />
      {/* Inner recessed circuit border */}
      <polygon
        points="50,13 82,31.5 82,68.5 50,87 18,68.5 18,31.5"
        fill="#07080a"
        stroke="#5a7a99"
        strokeWidth="1.4"
      />

      {/* Circuit trace "S" */}
      <path
        d="M67 30 H40 L31 39 V47 L38 51 H62 L69 55 V64 L60 72 H33"
        stroke="#ffc400"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Micro parallel trace leads */}
      <path
        d="M64 38 H44 L38 44 M36 58 L42 64 H62"
        stroke="#5a7a99"
        strokeWidth="1.8"
        strokeLinecap="square"
      />

      {/* Circuit terminal solder pads */}
      <circle cx="67" cy="30" r="3.4" fill="#07080a" stroke="#ffc400" strokeWidth="2.2" />
      <circle cx="33" cy="72" r="3.4" fill="#07080a" stroke="#ffc400" strokeWidth="2.2" />
      <circle cx="31" cy="39" r="2.2" fill="#ffc400" />
      <circle cx="69" cy="64" r="2.2" fill="#ffc400" />
    </svg>
  );
};
