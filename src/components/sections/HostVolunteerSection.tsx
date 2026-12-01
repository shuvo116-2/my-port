import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mic } from 'lucide-react';
import { SITE_DATA } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FillBadge, FillPhotoFrame } from '../ui/FillPlaceholder';
import { MagneticButton } from '../ui/MagneticButton';

export const HostVolunteerSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <section
      id="host-volunteer"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/80 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.hostVolunteer.code}
          title={SITE_DATA.sections.hostVolunteer.title}
          coords="FIELD OPS // 03"
          stamp="PUBLIC BRIEF"
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="brushed-metal tactical-clip mb-8 flex flex-col justify-between gap-5 border border-[#2d3640] p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#ffc400]/60 bg-[#07080a] text-[#ffc400]">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#e8e8e8] sm:text-base">
              {SITE_DATA.hostVolunteer.description}
            </p>
          </div>

          <MagneticButton
            variant="primary"
            href={SITE_DATA.hostVolunteer.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{SITE_DATA.hostVolunteer.linkedinCta}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.hostVolunteer.gallery.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <HudCard className="h-full p-4">
                <div className="flex h-full flex-col gap-3">
                  {item.photoUrl ? (
                    <img
                      src={item.photoUrl}
                      alt={item.eventTitle}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <FillPhotoFrame label={item.photoLabel} />
                  )}

                  <div className="space-y-2 pt-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a7a99]">
                      {item.roleLabel}
                    </span>
                    <FillBadge
                      text={item.eventTitle}
                      className="w-full justify-start"
                    />
                  </div>
                </div>
              </HudCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
