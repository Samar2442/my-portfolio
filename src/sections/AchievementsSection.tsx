import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy } from 'lucide-react';
import { HACKATHON_HIGHLIGHTS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const AchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'top 28%',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="achievements" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4FF24]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
              07 // Events &amp; Recognition
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
            Building alongside other teams.
          </h2>
        </div>

        <article
          ref={cardRef}
          className="glass-panel-elevated max-w-4xl rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4FF24]/35 bg-[#D4FF24]/10 text-[#D4FF24]">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                {HACKATHON_HIGHLIGHTS.headlineLabel}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                {HACKATHON_HIGHLIGHTS.headlineCount}
              </h3>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#9299AA]">
            {HACKATHON_HIGHLIGHTS.summary}
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {HACKATHON_HIGHLIGHTS.events.map((event) => (
              <li key={event.name} className="rounded-2xl border border-white/10 bg-[#030407]/60 p-4">
                <h4 className="font-display text-lg font-semibold text-[#F5F7FF]">{event.name}</h4>
                <p className="mt-2 text-sm text-[#9299AA]">Project: {event.project}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9299AA]">{event.outcome}</p>
                <p className="mt-3 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#7EA7F2]">
                  Participation · no award claimed
                </p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
