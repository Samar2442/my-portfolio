import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronRight, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectModal } from '../components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  cardRef: (el: HTMLDivElement | null) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, cardRef }) => {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -2.5,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 2.5,
    });
  };

  return (
    <div ref={cardRef} className="project-card-wrap">
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition:
            tilt.x === 0 && tilt.y === 0
              ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
        }}
        className="glass-panel-elevated group grid overflow-hidden rounded-3xl border border-white/[0.08] transition-colors duration-300 hover:border-[#1558C9]/50 lg:grid-cols-2"
      >
        <div className="relative min-h-[330px] overflow-hidden border-b border-white/10 bg-[#070A12] p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 top-1/4 h-48 w-48 rounded-full bg-[#1558C9]/15 blur-[90px]"
          />
          <div className="relative flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4FF24]">
              <Layers className="h-3.5 w-3.5" />
              Architecture sketch
            </span>
            <span className="rounded-full border border-white/10 bg-[#030407]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#9299AA]">
              {project.number}
            </span>
          </div>

          <p className="relative mt-2 text-[10px] text-[#9299AA]">
            Conceptual flow from project documentation—not a live dashboard or screenshot.
          </p>

          <ol className="relative mt-6 space-y-2.5" aria-label={`${project.title} conceptual architecture`}>
            {project.architectureSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#1558C9]/35 bg-[#1558C9]/10 font-mono text-[9px] text-[#7EA7F2]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-[#030407]/70 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-[#F5F7FF]">
                  {step}
                </span>
                {index < project.architectureSteps.length - 1 && (
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rotate-90 text-[#1558C9]" />
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1558C9]">
                {project.category}
              </span>
              <span className="rounded-full border border-[#D4FF24]/25 bg-[#D4FF24]/[0.06] px-3 py-1 font-mono text-[9px] leading-relaxed text-[#D4FF24]">
                {project.status}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F7FF] transition group-hover:text-[#D4FF24] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 font-display text-sm text-[#9299AA]">{project.subtitle}</p>
            <p className="mt-5 text-sm leading-relaxed text-[#9299AA]">{project.summary}</p>

            <ul className="mt-5 space-y-2">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F7FF]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4FF24]" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/[0.08] bg-[#030407]/60 px-2.5 py-1 font-mono text-[10px] text-[#9299AA]"
                >
                  {technology}
                </span>
              ))}
              {project.stack.length > 7 && (
                <span className="px-1 py-1 font-mono text-[10px] text-[#9299AA]">
                  +{project.stack.length - 7}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#D4FF24] transition hover:text-[#F5F7FF]"
            >
              Explore project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            {project.repositoryLinks.map((repository) => (
              <a
                key={repository.url}
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} ${repository.label} on GitHub`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-[#9299AA] transition hover:border-[#1558C9]/50 hover:text-[#F5F7FF]"
              >
                {repository.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotion();
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);
  const handleSelectProject = useCallback((project: ProjectItem) => setSelectedProject(project), []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 48, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              end: 'top 42%',
              scrub: 0.75,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="projects" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4FF24]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
                05 // Selected Work
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
              Projects, with the system behind them.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9299AA] lg:col-span-4">
            Open a project for its problem, architecture, key capabilities, and technical context. Architecture sketches are illustrative; repository links are provided only where available.
          </p>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={handleSelectProject}
              cardRef={(element) => {
                cardsRef.current[index] = element;
              }}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={handleCloseProject}
        onSelectProject={handleSelectProject}
      />
    </section>
  );
};
