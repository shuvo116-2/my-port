import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Download, ExternalLink, Mail } from 'lucide-react';
import { SITE_DATA } from '../../data';
import { MagneticButton } from '../ui/MagneticButton';
import { FillBadge } from '../ui/FillPlaceholder';

interface HeroSectionProps {
  onButtonHover: (hovering: boolean) => void;
  reducedMotion: boolean;
  onScrollToProjects?: () => void;
  onScrollToContact?: () => void;
  onScrollToAbout?: () => void;
}

const HERO_OVERLAP_ROLES = ['Developer', 'Roboticist', 'Host', 'Leadership'] as const;
const MARQUEE_TEXT =
  'APP DEVELOPER • ROBOTICIST • EVENT HOST • VOLUNTEER • LEADERSHIP • ATHLETE • ';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onButtonHover,
  reducedMotion,
  onScrollToProjects,
  onScrollToContact,
  onScrollToAbout,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showCvHint, setShowCvHint] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_OVERLAP_ROLES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const cvIsFill = SITE_DATA.identity.cvLink === '[FILL]';

  const handleCvClick = () => {
    if (cvIsFill) {
      setShowCvHint((prev) => !prev);
    } else {
      window.open(SITE_DATA.identity.cvLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between bg-gradient-to-b from-[#07080a]/30 via-[#07080a]/15 to-[#07080a]/72 pt-20 pb-8 text-[#e8e8e8]"
    >
      {/* Top Tactical HUD Metadata Row */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-b border-[#2d3640]/70 px-4 pt-3 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9ba8b5] sm:px-6">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 bg-[#ffc400]" aria-hidden="true" />
          <span className="text-[#e8e8e8]">{SITE_DATA.identity.fullName}</span>
        </span>
        <span>
          {SITE_DATA.identity.degree} · {SITE_DATA.identity.university}
        </span>
      </div>

      {/* Main Operative Dossier Hero (Offset Left on Desktop to Showcase 3D Helmet & Searchlight) */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-4 py-8 text-left sm:px-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5a7a99]">
          <span className="border border-[#b3121f]/75 bg-[#b3121f]/15 px-2.5 py-0.5 font-bold text-[#ff7380]">
            OPERATIVE FILE // 00
          </span>
          <span>{SITE_DATA.identity.team}</span>
          <span aria-hidden="true">/</span>
          <span>{SITE_DATA.identity.since}</span>
          <span aria-hidden="true">/</span>
          <span>{SITE_DATA.identity.location}</span>
        </div>

        {/* Giant Heavy Condensed Uppercase SHUVO Headline */}
        <div className="relative overflow-hidden py-1">
          <motion.h1
            initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-display select-none text-[21vw] font-bold uppercase leading-[0.86] tracking-[0.03em] text-[#e8e8e8] drop-shadow-[0_12px_34px_rgba(0,0,0,0.9)] sm:text-[15vw] lg:text-[154px]"
          >
            SHU<span className="text-[#ffc400]">VO</span>
          </motion.h1>
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '220%', opacity: [0, 0.6, 0] }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-28 -skew-x-12 bg-gradient-to-r from-transparent via-[#ffc400]/45 to-transparent"
            />
          )}
        </div>

        {/* Active Rotating Discipline Bar */}
        <div className="mt-3 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.22em] sm:text-base">
          <span className="text-[#5a7a99]">DESIGNATION:</span>
          <div className="relative min-w-[140px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={HERO_OVERLAP_ROLES[roleIndex]}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-bold text-[#ffc400]"
              >
                {HERO_OVERLAP_ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Tactical Gunmetal Tagline Panel */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="brushed-metal tactical-clip relative mt-6 max-w-xl border border-[#2d3640] px-6 py-4"
        >
          <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#ffc400]" />
          <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-[#ffc400]" />
          <p className="text-base leading-relaxed text-[#e8e8e8] sm:text-lg">
            “{SITE_DATA.identity.tagline}”
          </p>
        </motion.div>

        {/* Sharp Tactical Action Buttons */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center gap-3.5"
        >
          <MagneticButton
            variant="primary"
            href="#projects"
            onClick={(e) => {
              if (onScrollToProjects) {
                e.preventDefault();
                onScrollToProjects();
              }
            }}
            onHoverChange={onButtonHover}
          >
            <span>{SITE_DATA.hero.primaryCta}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            href="#contact"
            onClick={(e) => {
              if (onScrollToContact) {
                e.preventDefault();
                onScrollToContact();
              }
            }}
            onHoverChange={onButtonHover}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_DATA.hero.secondaryCta}</span>
          </MagneticButton>

          <MagneticButton
            variant="ghost"
            onClick={handleCvClick}
            onHoverChange={onButtonHover}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_DATA.hero.tertiaryCta}</span>
            {cvIsFill && (
              <span className="ml-1 font-mono text-[11px] text-[#ffc400]">[FILL]</span>
            )}
          </MagneticButton>
        </motion.div>

        {showCvHint && cvIsFill && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border border-[#2d3640] bg-[#14181d]/95 px-4 py-2.5 text-xs text-[#e8e8e8]">
            <FillBadge text="[FILL: CV URL]" />
            <span>Set identity.cvLink in src/data.ts to enable direct CV download.</span>
          </div>
        )}
      </div>

      {/* Black/Yellow Diagonal Hazard-Stripe Marquee + Scroll Cue */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 sm:px-6">
        <div className="hazard-stripe w-full border border-[#ffc400]/75 p-[3px] shadow-[0_12px_34px_rgba(0,0,0,0.75)]">
          <div className="w-full overflow-hidden bg-[#07080a] py-2 text-[#ffc400]">
            <div className="animate-marquee flex w-max whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.22em]">
              <span className="pr-4">{MARQUEE_TEXT.repeat(4)}</span>
              <span className="pr-4" aria-hidden="true">
                {MARQUEE_TEXT.repeat(4)}
              </span>
            </div>
          </div>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            if (onScrollToAbout) {
              e.preventDefault();
              onScrollToAbout();
            }
          }}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9ba8b5] transition-colors hover:text-[#ffc400]"
        >
          <span>Scroll to Descend</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
