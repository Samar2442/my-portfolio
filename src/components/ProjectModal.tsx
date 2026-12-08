import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  projects,
  onClose,
  onSelectProject,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const projectIndex = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const [architectureSelection, setArchitectureSelection] = React.useState<{
    projectId: string;
    index: number;
  } | null>(null);
  const selectedArchitectureStep =
    project && architectureSelection?.projectId === project.id ? architectureSelection.index : 0;
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject = projectIndex >= 0 && projectIndex < projects.length - 1
    ? projects[projectIndex + 1]
    : undefined;

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const nextIndex = projectIndex + (event.key === 'ArrowRight' ? 1 : -1);
        if (nextIndex >= 0 && nextIndex < projects.length) {
          event.preventDefault();
          onSelectProject(projects[nextIndex]);
        }
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [project, onClose, onSelectProject, projectIndex, projects]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030407]/85 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            ref={dialogRef}
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="glass-panel-elevated relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#030407] text-[#9299AA] transition hover:border-[#D4FF24]/45 hover:text-[#F5F7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4FF24] sm:right-6 sm:top-6"
            >
              <X className="h-4 w-4" />
            </button>

            <header className="pr-12">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF24]">
                PROJECT {project.number} // {project.category}
              </span>
              <h2 id="project-modal-title" className="mt-2 font-display text-3xl font-bold text-[#F5F7FF] sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 font-display text-base text-[#9299AA]">{project.subtitle}</p>
              <p className="mt-4 inline-flex max-w-full rounded-full border border-[#1558C9]/35 bg-[#1558C9]/[0.08] px-3 py-1.5 font-mono text-[10px] leading-relaxed text-[#B8C9E8]">
                {project.status}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  disabled={!previousProject}
                  onClick={() => previousProject && onSelectProject(previousProject)}
                  aria-label="Previous project"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 font-mono text-[10px] text-[#F5F7FF] transition hover:border-[#1558C9]/60 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <span className="font-mono text-[10px] text-[#9299AA]" aria-live="polite">
                  {String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  disabled={!nextProject}
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  aria-label="Next project"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 font-mono text-[10px] text-[#F5F7FF] transition hover:border-[#1558C9]/60 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </header>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <section className="rounded-2xl border border-white/10 bg-[#030407]/55 p-5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1558C9]">
                  Problem space
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F7FF]">
                  {project.problemStatement}
                </p>
              </section>
              <section className="rounded-2xl border border-white/10 bg-[#030407]/55 p-5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1558C9]">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9299AA]">
                  {project.summary}
                </p>
              </section>
            </div>

            <section className="mt-6 rounded-2xl border border-[#1558C9]/25 bg-[#070A12]/80 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#D4FF24]" />
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F7FF]">
                  Conceptual architecture
                </h3>
              </div>
              <p className="mb-5 text-xs leading-relaxed text-[#9299AA]">{project.architectureNote}</p>
              <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {project.architectureSteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={selectedArchitectureStep === index}
                      aria-label={`Select architecture stage ${index + 1}: ${step}`}
                      onClick={() => setArchitectureSelection({ projectId: project.id, index })}
                      className={`flex min-h-14 flex-1 items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4FF24] ${
                        selectedArchitectureStep === index
                          ? 'border-[#D4FF24]/45 bg-[#D4FF24]/[0.06]'
                          : 'border-white/[0.08] bg-[#030407]/75 hover:border-[#1558C9]/50'
                      }`}
                    >
                      <span className="font-mono text-[9px] text-[#1558C9]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs leading-relaxed text-[#F5F7FF]">{step}</span>
                    </button>
                    {index < project.architectureSteps.length - 1 && (
                      <ChevronRight aria-hidden="true" className="h-3 w-3 shrink-0 text-[#9299AA]" />
                    )}
                  </li>
                ))}
              </ol>
              <p aria-live="polite" className="mt-3 font-mono text-[9px] uppercase tracking-wider text-[#7EA7F2]">
                Selected stage: {project.architectureSteps[selectedArchitectureStep]}
              </p>
              <p className="mt-4 text-[10px] text-[#9299AA]">
                Architecture sketch based on the available repository or portfolio description; not a live system screenshot.
              </p>
            </section>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                  {project.featureLabel ?? 'Key capabilities'}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-xs leading-relaxed text-[#F5F7FF]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4FF24]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                  Engineering notes
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.engineeringNotes.map((note) => (
                    <li
                      key={note}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-xs leading-relaxed text-[#9299AA]"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                    Technology
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-[#111416] px-2.5 py-1 font-mono text-[10px] text-[#F5F7FF]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <footer className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="max-w-xl">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#1558C9]">
                  Contribution context
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#9299AA]">
                  Individual task breakdown and live-demo availability are not documented in the linked or supplied project materials.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.repositoryLinks.length > 0 ? (
                  project.repositoryLinks.map((repository) => (
                    <a
                      key={repository.url}
                      href={repository.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#D4FF24] px-3.5 py-2 font-mono text-[10px] font-semibold text-[#030407] transition hover:bg-[#F5F7FF]"
                    >
                      {repository.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))
                ) : (
                  <span className="rounded-xl border border-white/10 px-3.5 py-2 font-mono text-[10px] text-[#9299AA]">
                    No public repository linked
                  </span>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3.5 py-2 font-mono text-[10px] text-[#F5F7FF] transition hover:border-[#1558C9]"
                  >
                    Live demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
