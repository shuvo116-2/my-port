import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, Terminal, Trophy, Zap } from 'lucide-react';
import { SITE_DATA, type AchievementBadge } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';

const badgeIcons: Record<
  AchievementBadge['kind'],
  React.ComponentType<{ className?: string }>
> = {
  competition: Trophy,
  robotics: Cpu,
  bootcamp: Terminal,
  hackathon: Zap,
};

export const AchievementsSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <section
      id="achievements"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/80 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.achievements.code}
          title={SITE_DATA.sections.achievements.title}
          coords="TROPHY VAULT // 07"
          stamp="HONORS"
          subtitle="Verified competitions, robotics showcases, bootcamps, and hackathons."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_DATA.achievements.map((badge, idx) => {
            const Icon = badgeIcons[badge.kind] || Award;
            return (
              <motion.div
                key={badge.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <HudCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="tactical-clip-sm flex h-12 w-12 shrink-0 items-center justify-center border border-[#ffc400]/65 bg-[#07080a] text-[#ffc400]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#5a7a99]">
                        PLAQUE 0{idx + 1} · VERIFIED
                      </span>
                      <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-wide text-[#e8e8e8]">
                        {badge.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#9ba8b5]">
                        {badge.context}
                      </p>
                    </div>
                  </div>
                </HudCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
