import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { SITE_DATA } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FillBadge } from '../ui/FillPlaceholder';

export const LeadershipSection: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section
      id="leadership"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/82 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.leadership.code}
          title={SITE_DATA.sections.leadership.title}
          coords="COMMAND TABLE // 02"
          stamp="CLEARANCE A"
          subtitle="Leading technical societies, campus robotics initiatives, and organizing university-scale events."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SITE_DATA.leadership.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <HudCard className="h-full p-6 sm:p-8" featured={item.highlight}>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2d3640] pb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                          item.highlight ? 'font-bold text-[#ffc400]' : 'text-[#5a7a99]'
                        }`}
                      >
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                      <span className="font-mono text-xs text-[#5a7a99]">
                        UNIT // 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#e8e8e8] sm:text-3xl">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#5a7a99]">
                      {item.organization}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#d3dbe3]">
                      {item.details}
                    </p>
                  </div>

                  {item.fillNote && (
                    <div className="pt-2">
                      <FillBadge text={item.fillNote} />
                    </div>
                  )}
                </div>
              </HudCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
