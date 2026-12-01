import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { PerformanceProfile } from '../../utils/device';
import { SITE_DATA } from '../../data';
import { ErrorBoundary } from '../ErrorBoundary';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillSphere } from '../three/SkillSphere';

interface SkillsSectionProps {
  profile: PerformanceProfile;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ profile }) => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/82 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.skills.code}
          title={SITE_DATA.sections.skills.title}
          coords="HOLOGRAM MATRIX // 04"
          stamp="ACTIVE ARSENAL"
          subtitle="Drag the 3D hologram sphere to inspect technical capabilities, or select any skill node below."
        />

        <motion.div
          initial={profile.reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <HudCard className="p-5 sm:p-8" disableTilt>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ErrorBoundary
                  fallback={
                    <div className="flex h-[380px] items-center justify-center font-mono text-xs text-[#ffc400]">
                      Interactive 3D Skill Hologram unavailable on this device. Use the skill buttons to explore.
                    </div>
                  }
                >
                  <SkillSphere
                    skills={SITE_DATA.skills.technical}
                    reducedMotion={profile.reducedMotion}
                    dpr={profile.dpr}
                    isSoftwareGl={profile.isSoftwareGl}
                    selectedSkill={selectedSkill}
                    onSelectSkill={setSelectedSkill}
                  />
                </ErrorBoundary>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div>
                  <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffc400]">
                    Technical Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {SITE_DATA.skills.technical.map((skill) => {
                      const active = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setSelectedSkill(active ? null : skill)}
                          className={`tactical-clip-sm px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-all duration-150 ${
                            active
                              ? 'border border-[#ffc400] bg-[#ffc400] font-bold text-[#07080a]'
                              : 'border border-[#2d3640] bg-[#07080a]/85 text-[#e8e8e8] hover:border-[#ffc400] hover:text-[#ffc400]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-[#2d3640] pt-5">
                  <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#5a7a99]">
                    Leadership & Soft Skills
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-[#d3dbe3]">
                    {SITE_DATA.skills.soft.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        <span>{skill}</span>
                        {idx < SITE_DATA.skills.soft.length - 1 && (
                          <span aria-hidden="true" className="text-[#5a7a99]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </HudCard>
        </motion.div>
      </div>
    </section>
  );
};
