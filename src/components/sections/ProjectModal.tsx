import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../../data';
import { FillBadge } from '../ui/FillPlaceholder';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#07080a]/82 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="brushed-metal tactical-clip relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#ffc400]/65 p-6 text-[#e8e8e8] shadow-[0_32px_80px_rgba(0,0,0,0.95)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#2d3640] pb-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#ffc400]">{project.category}</span>
                  {project.featured && (
                    <>
                      <span className="text-[#5a7a99]">·</span>
                      <span className="border border-[#b3121f]/70 bg-[#b3121f]/15 px-2 py-0.5 text-[10px] font-bold text-[#ff7380]">
                        FEATURED
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl font-bold uppercase tracking-wide text-[#e8e8e8] sm:text-4xl"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#5a7a99]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2d3640] bg-[#07080a] text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:bg-[#ffc400] hover:text-[#07080a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#d3dbe3] sm:text-base">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-6 border-t border-[#2d3640] pt-5">
                <h4 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#ffc400]">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-sm text-[#e8e8e8]/90">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ffc400]"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 border-t border-[#2d3640] pt-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#9ba8b5]">
                {project.tags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {idx < project.tags.length - 1 && (
                      <span aria-hidden="true" className="text-[#5a7a99]">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {(project.techFill || project.linkFill) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techFill && <FillBadge text={project.techFill} />}
                  {project.linkFill && <FillBadge text={project.linkFill} />}
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              {project.liveDemoUrl && (
                <MagneticButton
                  variant="primary"
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              )}
              <button
                type="button"
                onClick={onClose}
                className="tactical-clip-sm border border-[#2d3640] bg-[#07080a] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:text-[#ffc400]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
