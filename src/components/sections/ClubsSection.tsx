import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';

export const ClubsSection: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section
      id="clubs"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/82 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.clubs.code}
          title={SITE_DATA.sections.clubs.title}
          coords="ALLIANCES // 06"
          stamp="RECORD LOG"
          subtitle="University societies, technical communities, and youth organizations."
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#ffc400] via-[#5a7a99] to-[#2d3640] sm:left-4"
          />

          <div className="space-y-4">
            {SITE_DATA.clubs.map((club, idx) => (
              <motion.div
                key={club.id}
                initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] h-3 w-3 rotate-45 border border-[#ffc400] bg-[#07080a] sm:-left-[30px]"
                />

                <HudCard className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#e8e8e8] sm:text-2xl">
                        {club.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#5a7a99]">
                        {club.affiliation}
                      </p>
                    </div>
                    <span className="self-start font-mono text-xs font-semibold uppercase tracking-wider text-[#ffc400] sm:self-center">
                      {club.role}
                    </span>
                  </div>
                </HudCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
