import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, MapPin } from 'lucide-react';
import { SITE_DATA, type CounterItem } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FillBadge } from '../ui/FillPlaceholder';

interface AnimatedCounterProps {
  item: CounterItem;
  reducedMotion: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ item, reducedMotion }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(
    reducedMotion || item.value === null ? (item.value ?? 0) : 0
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (item.value === null || reducedMotion || hasAnimated.current) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const target = item.value!;
          const start = performance.now();
          const duration = 850;
          let lastTick = -1;

          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            // Stepped digital display tick feel
            const stepped = Math.floor(p * 18) / 18;
            const val = Math.round(target * (p >= 1 ? 1 : stepped));
            if (val !== lastTick) {
              lastTick = val;
              setDisplayValue(val);
            }
            if (p < 1) requestAnimationFrame(tick);
            else setDisplayValue(target);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [item.value, reducedMotion]);

  return (
    <HudCard className="p-6">
      <div ref={ref} className="flex flex-col justify-between gap-2">
        {item.isFill ? (
          <div className="pt-1">
            <FillBadge text={item.fillText || '[FILL]'} />
          </div>
        ) : (
          <div className="font-mono text-4xl font-bold leading-none tracking-tight text-[#ffc400] tabular-nums sm:text-5xl">
            {String(displayValue).padStart(2, '0')}
            {item.suffix}
          </div>
        )}
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9ba8b5]">
          {item.label}
        </div>
      </div>
    </HudCard>
  );
};

export const AboutSection: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section
      id="about"
      className="relative z-10 bg-gradient-to-b from-[#07080a]/72 via-[#07080a]/78 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code={SITE_DATA.sections.about.code}
          title={SITE_DATA.sections.about.title}
          coords="ROOFTOP SECTOR // 01"
          stamp="VERIFIED"
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <HudCard className="p-6 sm:p-8 lg:p-10" featured>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="space-y-5 lg:col-span-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#9ba8b5]">
                  <span className="font-bold text-[#ffc400]">
                    {SITE_DATA.identity.fullName} ({SITE_DATA.identity.shortName})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{SITE_DATA.identity.since}</span>
                </div>

                <p className="text-base leading-relaxed text-[#e8e8e8] sm:text-lg">
                  {SITE_DATA.identity.summary}
                </p>

                <p className="font-mono text-xs leading-relaxed text-[#5a7a99]">
                  ROLES: {SITE_DATA.identity.rolesLine}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5 border-t border-[#2d3640] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ffc400]">
                    <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-bold">Career Focus</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#d3dbe3]">
                    {SITE_DATA.identity.careerGoals}
                  </p>
                </div>

                <div className="space-y-2 text-xs text-[#9ba8b5]">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 shrink-0 text-[#5a7a99]" aria-hidden="true" />
                    <span>{SITE_DATA.identity.university}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#ffc400]" aria-hidden="true" />
                    <span>Based in {SITE_DATA.identity.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </HudCard>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.aboutCounters.map((counter) => (
            <AnimatedCounter key={counter.id} item={counter} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
};
