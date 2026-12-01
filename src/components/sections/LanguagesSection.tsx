import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const RING_COLORS = ['#ffc400', '#5a7a99', '#8fa4ba', '#e8e8e8'];

export const LanguagesSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <section
      id="languages"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/80 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.languages.code}
          title={SITE_DATA.sections.languages.title}
          coords="COMMS PROTOCOL // 09"
          stamp="FLUENCY"
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {SITE_DATA.languages.map((lang, idx) => {
            const targetOffset = CIRCUMFERENCE * (1 - lang.percentage / 100);
            const strokeColor = RING_COLORS[idx % RING_COLORS.length];

            return (
              <motion.div
                key={lang.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <HudCard className="flex flex-col items-center p-6 text-center">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <svg
                      className="h-full w-full -rotate-90"
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r={RADIUS}
                        fill="none"
                        stroke="#1f252c"
                        strokeWidth="6"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r={RADIUS}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="6"
                        strokeLinecap="butt"
                        strokeDasharray={CIRCUMFERENCE}
                        initial={{
                          strokeDashoffset: reducedMotion ? targetOffset : CIRCUMFERENCE,
                        }}
                        whileInView={{ strokeDashoffset: targetOffset }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.95,
                          ease: [0.22, 1, 0.36, 1],
                          delay: idx * 0.08,
                        }}
                      />
                    </svg>
                    <span className="absolute font-mono text-sm font-bold text-[#ffc400] tabular-nums">
                      {lang.level}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#e8e8e8]">
                    {lang.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#9ba8b5]">
                    Proficiency: {lang.level}
                  </p>
                </HudCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
