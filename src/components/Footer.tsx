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
            <span className="font-display text-base font-bold text-[#F4F5F0]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-[#C6F36A]">// SD</span>
          </div>
          <p className="mt-1 font-mono text-xs text-[#6E7470]">
            Full Stack Developer &bull; Cybersecurity &bull; AI Engineering
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#A5AAA5]">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#F4F5F0]">
            Top
          </button>
          <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#F4F5F0]">
            Projects
          </button>
          <button type="button" onClick={() => onNavigate('expertise')} className="hover:text-[#F4F5F0]">
            Expertise
          </button>
          <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#F4F5F0]">
            Contact
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Samaresh Debnath"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111416] text-[#A5AAA5] transition hover:border-[#C6F36A]/45 hover:text-[#C6F36A]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111416] text-[#A5AAA5] transition hover:border-[#C6F36A]/45 hover:text-[#C6F36A]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111416] text-[#A5AAA5] transition hover:border-[#79A9A0]/45 hover:text-[#79A9A0]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
