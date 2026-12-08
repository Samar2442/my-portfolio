import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, ExternalLink, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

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
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="glass-panel-elevated relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111416] text-[#A5AAA5] transition hover:border-[#C6F36A]/45 hover:text-[#F4F5F0]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F36A]">
                PROJECT {project.number} // {project.category}
              </span>
              <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-bold text-[#F4F5F0]">
                {project.title}
              </h3>
              <p className="mt-1 font-display text-base text-[#79A9A0]">{project.subtitle}</p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#A5AAA5] sm:text-base">
              {project.summary}
            </p>

            {/* Architecture Note */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#111416]/85 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F4F5F0]">
                <Layers className="h-3.5 w-3.5 text-[#C6F36A]" />
                <span>System Architecture</span>
              </div>
              <p className="text-xs leading-relaxed text-[#A5AAA5] sm:text-sm">
                {project.architectureNote}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E7470]">
                Key Capabilities
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-[#F4F5F0]"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6F36A]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D0F]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#111416] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Code2 className="h-3.5 w-3.5 text-[#79A9A0]" />
                  <span className="font-mono text-[11px] text-[#A5AAA5]">
                    {project.codeSnippet.filename}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase text-[#6E7470]">
                  {project.codeSnippet.language}
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F4F5F0]">
                <code>{project.codeSnippet.lines.join('\n')}</code>
              </pre>
            </div>

            {/* Stack & GitHub */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#171B1D] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C6F36A] px-4 py-2 font-mono text-xs font-semibold text-[#0B0D0F] transition hover:bg-[#A8D84E]"
              >
                <span>GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
