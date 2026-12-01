import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, ExternalLink, FlaskConical, FolderGit2, Layers } from 'lucide-react';
import { SITE_DATA, type ProjectCategory, type ProjectItem } from '../../data';
import { HudCard } from '../ui/HudCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FillBadge } from '../ui/FillPlaceholder';
import { MagneticButton } from '../ui/MagneticButton';
import { ProjectModal } from './ProjectModal';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Software', 'Robotics', 'Research'];

export const ProjectsSection: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return SITE_DATA.projects;
    return SITE_DATA.projects.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);
  const showCProjects = activeTab === 'All' || activeTab === 'Software';

  const getCategoryIcon = (category: ProjectCategory) => {
    if (category === 'Robotics') return Cpu;
    if (category === 'Research') return FlaskConical;
    return Layers;
  };

  return (
    <section
      id="projects"
      className="relative z-10 bg-gradient-to-b from-[#0b0d11]/85 via-[#07080a]/80 to-[#0b0d11]/85 py-20 text-[#e8e8e8] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            code={SITE_DATA.sections.projects.code}
            title={SITE_DATA.sections.projects.title}
            coords="WORKSHOP BAY // 05"
            stamp="BLUEPRINTS"
            subtitle="Click any project dossier to inspect engineering details, architecture, and outcomes."
          />

          {/* Tactical Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap items-center gap-1 border border-[#2d3640] bg-[#14181d] p-1 self-start md:mb-12"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-2 font-mono text-xs uppercase font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#ffc400] text-[#07080a]'
                      : 'text-[#9ba8b5] hover:bg-[#1f252c] hover:text-[#e8e8e8]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Dossier: LOGICLAB */}
        {featuredProject && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7"
          >
            <HudCard
              featured
              onClick={() => setSelectedProject(featuredProject)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(featuredProject);
                }
              }}
              role="button"
              tabIndex={0}
              ariaLabel={`Inspect ${featuredProject.title}`}
              className="p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                    <span className="border border-[#ffc400] bg-[#ffc400]/15 px-2.5 py-0.5 font-bold text-[#ffc400]">
                      FEATURED BLUEPRINT
                    </span>
                    <span className="text-[#5a7a99]">·</span>
                    <span className="text-[#9ba8b5]">{featuredProject.category}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[#e8e8e8] sm:text-4xl">
                      {featuredProject.title}
                    </h3>
                    {featuredProject.subtitle && (
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#ffc400]">
                        {featuredProject.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-[#d3dbe3] sm:text-base">
                    {featuredProject.description}
                  </p>

                  {featuredProject.highlights && (
                    <ul className="grid gap-2 pt-1 text-xs text-[#e8e8e8]/90 sm:grid-cols-2 sm:text-sm">
                      {featuredProject.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#ffc400]"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 font-mono text-xs text-[#9ba8b5]">
                    {featuredProject.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {idx < featuredProject.tags.length - 1 && (
                          <span aria-hidden="true" className="text-[#5a7a99]">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                    {featuredProject.techFill && (
                      <FillBadge text={featuredProject.techFill} />
                    )}
                  </div>
                </div>

                <div
                  className="flex flex-col items-start gap-3 border-t border-[#2d3640] pt-5 lg:col-span-4 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                  onClick={(e) => e.stopPropagation()}
                >
                  {featuredProject.liveDemoUrl && (
                    <MagneticButton
                      variant="primary"
                      href={featuredProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full lg:w-auto"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5a7a99] transition-colors hover:text-[#ffc400]"
                  >
                    <span>Inspect Specifications</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </HudCard>
          </motion.div>
        )}

        {/* Project Dossier Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regularProjects.map((project, idx) => {
            const Icon = getCategoryIcon(project.category);
            return (
              <motion.div
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <HudCard
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  ariaLabel={`Open details for ${project.title}`}
                  className="h-full p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#2d3640] pb-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#ffc400]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.category}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#5a7a99] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ffc400]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#e8e8e8]">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-1 font-mono text-xs text-[#5a7a99]">
                          {project.subtitle}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#d3dbe3]">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[#2d3640] pt-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#9ba8b5]">
                        {project.tags.map((tag, tIdx) => (
                          <React.Fragment key={tag}>
                            <span>{tag}</span>
                            {tIdx < project.tags.length - 1 && (
                              <span aria-hidden="true" className="text-[#5a7a99]">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                      {project.linkFill && <FillBadge text={project.linkFill} />}
                    </div>
                  </div>
                </HudCard>
              </motion.div>
            );
          })}
        </div>

        {/* C Programming Mini Projects */}
        {showCProjects && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffc400]">
                C Programming Foundations
              </h3>
              <a
                href={SITE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="tactical-clip-sm inline-flex items-center gap-1.5 border border-[#5a7a99] bg-[#14181d] px-3.5 py-1.5 font-mono text-xs text-[#e8e8e8] transition-colors hover:border-[#ffc400] hover:bg-[#ffc400] hover:text-[#07080a]"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SITE_DATA.cProjects.map((cp) => (
                <HudCard key={cp.id} className="p-5">
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div>
                      <h4 className="font-display text-lg font-bold uppercase tracking-wide text-[#e8e8e8]">
                        {cp.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9ba8b5]">
                        {cp.description}
                      </p>
                    </div>
                    <a
                      href={cp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#ffc400] transition-colors hover:text-[#e8e8e8]"
                    >
                      <span>GitHub Profile</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </HudCard>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
