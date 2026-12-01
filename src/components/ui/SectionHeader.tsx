import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  code: string;
  title: string;
  subtitle?: string;
  serifOverlay?: string;
  surface?: 'light' | 'night';
  coords?: string;
  stamp?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  code,
  title,
  subtitle,
  coords = '24.3745°N 88.6042°E',
  stamp = 'DECLASSIFIED',
}) => {
  return (
    <div className="mb-10 border-b border-[#2d3640] pb-6 md:mb-12">
      {/* HUD Case-File Meta Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-[#ffc400]" aria-hidden="true" />
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#ffc400]"
          >
            FILE {code}
          </motion.span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a7a99]">
          <span className="hidden sm:inline">{coords}</span>
          <span
            aria-hidden="true"
            className="tactical-barcode inline-block h-3 w-12 text-[#5a7a99]/80"
          />
          <span className="border border-[#b3121f]/65 bg-[#b3121f]/12 px-2 py-0.5 font-bold text-[#e8707a]">
            {stamp}
          </span>
        </div>
      </div>

      {/* Giant Heavy Condensed Uppercase Oswald 700 Headline with Masked Reveal & Light Sweep */}
      <div className="relative inline-block overflow-hidden py-1">
        <motion.h2
          initial={{ y: '105%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-[0.03em] text-[#e8e8e8] sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h2>
        <motion.span
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0 }}
          whileInView={{ x: '220%', opacity: [0, 0.65, 0] }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-[#ffc400]/45 to-transparent"
        />
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9ba8b5] sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
