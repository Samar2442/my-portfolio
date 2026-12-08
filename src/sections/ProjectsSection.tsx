import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Terminal } from 'lucide-react';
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    setTilt({ x, y });
  };

  return (
    <div
      ref={cardRef}
      style={{ perspective: '1200px' }}
      className="h-full"
    >
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
        className="glass-panel-elevated group flex h-full flex-col justify-between rounded-3xl p-6 transition-colors duration-300 hover:border-[#C6F36A]/35 sm:p-7"
      >
        <div>
          {/* Top Metadata */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6F36A]">
              PROJECT {project.number}
            </span>
            <span className="rounded-full border border-white/10 bg-[#111416] px-3 py-1 font-mono text-[11px] text-[#79A9A0]">
              {project.category}
            </span>
          </div>

          {/* Title & Subtitle */}
          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F5F0] transition group-hover:text-[#C6F36A] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 font-display text-sm font-medium text-[#A5AAA5]">
            {project.subtitle}
          </p>

          {/* Interactive Architecture Mockup / Terminal Preview */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D0F]/90">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111416]/90 px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-[#C6F36A]/60" />
                <span className="ml-2 font-mono text-[10px] text-[#A5AAA5]">
                  {project.codeSnippet.filename}
                </span>
              </div>
              <Terminal className="h-3 w-3 text-[#79A9A0]" />
            </div>

            <div className="p-3.5">
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[#A5AAA5]">
                <code>{project.codeSnippet.lines.slice(0, 3).join('\n')}</code>
              </pre>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/5 pt-2.5">
                {project.telemetry.map((t) => (
                  <div key={t.label}>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#6E7470]">
                      {t.label}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#F4F5F0]">{t.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-[#A5AAA5]">
            {project.summary}
          </p>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-[#111416] px-2.5 py-1 font-mono text-[11px] text-[#F4F5F0]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#C6F36A] transition hover:text-[#A8D84E]"
          >
            <span>Inspect Architecture</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#A5AAA5] transition hover:border-white/25 hover:text-[#F4F5F0]"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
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

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 60, opacity: 0.15, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 45%',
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
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C6F36A]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F36A]">
                04 // Featured Projects
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-5xl">
              Selected engineering &amp; security systems.
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#A5AAA5]">
            Each project pairs resilient backend architecture with focused AI or cybersecurity workflows.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              cardRef={(el) => {
                cardsRef.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
