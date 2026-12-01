import React from 'react';
import { Edit3, Image as ImageIcon } from 'lucide-react';

interface FillBadgeProps {
  text: string;
  className?: string;
  tone?: 'dark' | 'light';
}

export const FillBadge: React.FC<FillBadgeProps> = ({
  text,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-dashed border-[#ffc400]/55 bg-[#ffc400]/10 px-3 py-1 font-mono text-xs text-[#ffc400] ${className}`}
    >
      <Edit3 className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
};

interface FillPhotoFrameProps {
  label: string;
  aspectClass?: string;
  className?: string;
  tone?: 'dark' | 'light';
}

export const FillPhotoFrame: React.FC<FillPhotoFrameProps> = ({
  label,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  return (
    <div
      className={`carbon-fiber relative flex w-full flex-col items-center justify-center overflow-hidden border border-dashed border-[#5a7a99]/60 p-4 text-center tactical-clip-sm ${aspectClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[#ffc400]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-[#ffc400]"
      />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center border border-[#5a7a99]/60 bg-[#14181d] text-[#ffc400]">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#ffc400]">
          {label}
        </span>
      </div>
    </div>
  );
};
