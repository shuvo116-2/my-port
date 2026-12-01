import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_DATA } from '../data';
import { OperativeCrest } from './ui/OperativeCrest';

interface FooterProps {
  onBackToTop?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  return (
    <footer className="relative z-10 border-t border-[#2d3640] bg-[#07080a] py-8 text-[#e8e8e8]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <OperativeCrest className="h-6 w-6" />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9ba8b5]">
            {SITE_DATA.contact.footerText}
          </p>
        </div>

        <a
          href="#hero"
          onClick={(e) => {
            if (onBackToTop) {
              e.preventDefault();
              onBackToTop();
            }
          }}
          className="tactical-clip-sm inline-flex items-center gap-2 border border-[#ffc400] bg-[#14181d] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ffc400] transition-colors hover:bg-[#ffc400] hover:text-[#07080a]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
