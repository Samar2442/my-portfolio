import React from 'react';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0B0D0F]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-base font-bold text-[#F5F7FF]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-[#D4FF24]">// SD</span>
          </div>
          <p className="mt-1 font-mono text-xs text-[#6E7470]">
            Full Stack Developer &bull; Cybersecurity &bull; AI Engineering
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#A5AAA5]">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#F5F7FF]">
            Top
          </button>
          <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#F5F7FF]">
            Projects
          </button>
          <button type="button" onClick={() => onNavigate('expertise')} className="hover:text-[#F5F7FF]">
            Expertise
          </button>
          <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#F5F7FF]">
            Contact
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Samaresh Debnath"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#030407] text-[#9299AA] transition hover:border-[#D4FF24]/45 hover:text-[#D4FF24]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#030407] text-[#9299AA] transition hover:border-[#D4FF24]/45 hover:text-[#D4FF24]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#030407] text-[#9299AA] transition hover:border-[#1558C9]/50 hover:text-[#7EA7F2]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
