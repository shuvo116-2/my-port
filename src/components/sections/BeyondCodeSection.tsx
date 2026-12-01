import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Dumbbell, Film, Footprints, Gamepad2, Trophy } from 'lucide-react';
import { SITE_DATA, type BeyondCodeItem } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FillBadge, FillPhotoFrame } from '../ui/FillPlaceholder';

const iconMap: Record<
  BeyondCodeItem['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  football: Trophy,
  fitness: Dumbbell,
  marathon: Footprints,
  acting: Clapperboard,
  editing: Film,
  gaming: Gamepad2,
};

export const BeyondCodeSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <section
      id="beyond-code"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/82 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.beyondCode.code}
          title={SITE_DATA.sections.beyondCode.title}
          coords="TRAINING DECK // 08"
          stamp="OFF-DUTY"
          subtitle="Athletics, stage performance, creative media, and strategy outside engineering."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_DATA.beyondCode.map((item, idx) => {
            const Icon = iconMap[item.iconKey];
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <HudCard className="h-full p-5">
                  <div className="flex h-full flex-col gap-4">
                    {item.photoUrl ? (
                      <img
                        src={item.photoUrl}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : (
                      <FillPhotoFrame label={item.photoPlaceholder} />
                    )}

                    <div className="flex items-start gap-3">
                      <div className="tactical-clip-sm flex h-10 w-10 shrink-0 items-center justify-center border border-[#5a7a99]/60 bg-[#07080a] text-[#ffc400]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#e8e8e8]">
                          {item.title}
                        </h3>
                        {item.isFillDescription ? (
                          <div className="mt-1.5">
                            <FillBadge text={item.description} />
                          </div>
                        ) : (
                          <p className="mt-1 text-sm text-[#9ba8b5]">{item.description}</p>
                        )}
                      </div>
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
