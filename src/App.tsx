import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { usePerformanceProfile } from './utils/device';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BootLoader } from './components/BootLoader';
import { CrosshairCursor } from './components/CrosshairCursor';
import { Navbar } from './components/Navbar';
import { NightCityCanvas } from './components/three/NightCityCanvas';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { HostVolunteerSection } from './components/sections/HostVolunteerSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ClubsSection } from './components/sections/ClubsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { BeyondCodeSection } from './components/sections/BeyondCodeSection';
import { LanguagesSection } from './components/sections/LanguagesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = [
  'hero',
  'about',
  'leadership',
  'host-volunteer',
  'skills',
  'projects',
  'clubs',
  'achievements',
  'beyond-code',
  'languages',
  'contact',
];

export default function App() {
  const profile = usePerformanceProfile();
  const scrollProgressRef = useRef(0);
  const heroHoverRef = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [searchlightActive, setSearchlightActive] = useState(profile.reducedMotion);

  // Lenis smooth scrolling (disabled when prefers-reduced-motion is active)
  useEffect(() => {
    if (profile.reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [profile.reducedMotion]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -56 });
    } else {
      el.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  // Track scroll progress for 3D camera journey & navbar telemetry bar
  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      scrollProgressRef.current = pct;
      setScrollProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Track active section for Navbar highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleHeroHover = (hovering: boolean) => {
    heroHoverRef.current = hovering;
  };

  const handleBootComplete = useCallback(() => {
    setSearchlightActive(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07080a] text-[#e8e8e8]">
      <BootLoader
        reducedMotion={profile.reducedMotion}
        onComplete={handleBootComplete}
      />

      <CrosshairCursor
        enabled={!profile.isTouch && !profile.isMobile && !profile.reducedMotion}
      />

      {/* Fullscreen Night City Skyline, Robotic Helmet & Scroll Journey 3D Canvas */}
      <ErrorBoundary
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,196,0,0.12)_0%,transparent_45%),radial-gradient(circle_at_75%_60%,rgba(90,122,153,0.12)_0%,transparent_50%)] bg-[#07080a]"
          />
        }
      >
        <NightCityCanvas
          scrollProgressRef={scrollProgressRef}
          heroHoverRef={heroHoverRef}
          profile={profile}
          searchlightActive={searchlightActive}
        />
      </ErrorBoundary>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        <HeroSection
          onButtonHover={handleHeroHover}
          reducedMotion={profile.reducedMotion}
          onScrollToProjects={() => scrollToSection('projects')}
          onScrollToContact={() => scrollToSection('contact')}
          onScrollToAbout={() => scrollToSection('about')}
        />
        <AboutSection reducedMotion={profile.reducedMotion} />
        <LeadershipSection reducedMotion={profile.reducedMotion} />
        <HostVolunteerSection reducedMotion={profile.reducedMotion} />
        <SkillsSection profile={profile} />
        <ProjectsSection reducedMotion={profile.reducedMotion} />
        <ClubsSection reducedMotion={profile.reducedMotion} />
        <AchievementsSection reducedMotion={profile.reducedMotion} />
        <BeyondCodeSection reducedMotion={profile.reducedMotion} />
        <LanguagesSection reducedMotion={profile.reducedMotion} />
        <ContactSection reducedMotion={profile.reducedMotion} />
      </main>

      <Footer onBackToTop={() => scrollToSection('hero')} />

      {/* Fine film-grain + subtle noir vignette overlay */}
      <div
        aria-hidden="true"
        className="night-grain pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        aria-hidden="true"
        className="night-vignette pointer-events-none fixed inset-0 z-[69]"
      />
    </div>
  );
}
