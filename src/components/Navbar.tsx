import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_DATA } from '../data';
import { OperativeCrest } from './ui/OperativeCrest';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate?: (id: string) => void;
}

const ALL_MENU_LINKS = [
  { id: 'about', label: 'About', code: '01' },
  { id: 'leadership', label: 'Leadership', code: '02' },
  { id: 'host-volunteer', label: 'Host & Volunteer', code: '03' },
  { id: 'skills', label: 'Skills', code: '04' },
  { id: 'projects', label: 'Projects', code: '05' },
  { id: 'clubs', label: 'Clubs', code: '06' },
  { id: 'achievements', label: 'Achievements', code: '07' },
  { id: 'beyond-code', label: 'Beyond Code', code: '08' },
  { id: 'languages', label: 'Languages', code: '09' },
  { id: 'contact', label: 'Contact', code: '10' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  scrollProgress,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#2d3640] bg-[#07080a]/92">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Brand left: Original Hex Circuit-S Emblem + SHUVO */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-wider text-[#e8e8e8] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#ffc400]"
        >
          <OperativeCrest className="h-7 w-7" />
          <span>{SITE_DATA.nav.brand}</span>
        </a>

        {/* Tactical Menu Button Right */}
        <div ref={menuContainerRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="tactical-clip-sm inline-flex items-center gap-2 border border-[#ffc400]/75 bg-[#14181d] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#ffc400] transition-colors duration-200 hover:bg-[#ffc400] hover:text-[#07080a] whitespace-nowrap shrink-0"
          >
            <span>Menu</span>
            {menuOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {menuOpen && (
            <nav
              aria-label="Primary navigation"
              className="brushed-metal tactical-clip absolute right-0 mt-3 w-64 border border-[#5a7a99]/50 p-2.5 shadow-[0_24px_56px_rgba(0,0,0,0.9)]"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#2d3640] px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a7a99]">
                <span>FILES // INDEX</span>
                <span className="text-[#ffc400]">10</span>
              </div>
              <div className="flex flex-col gap-0.5">
                {ALL_MENU_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`flex items-center justify-between px-3 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                        isActive
                          ? 'bg-[#ffc400] text-[#07080a] font-bold'
                          : 'text-[#e8e8e8] hover:bg-[#1f252c] hover:text-[#ffc400]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={isActive ? 'text-[#07080a]/70' : 'text-[#5a7a99]'}>
                          {link.code}
                        </span>
                        <span>{link.label}</span>
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-bold">ACTIVE</span>
                      )}
                    </a>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* Signal-Yellow Scroll Telemetry Bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#1f252c]">
        <div
          className="h-full bg-[#ffc400] shadow-[0_0_10px_rgba(255,196,0,0.7)] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>
    </header>
  );
};
