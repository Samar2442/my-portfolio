import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHON_HIGHLIGHTS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const AchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = blockRefs.current.filter(Boolean);
      if (blocks.length === 0) return;

      gsap.fromTo(
        blocks,
        { y: 40, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'top 25%',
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
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4FF24]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
              06 // Education &amp; Recognition
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
            A foundation for the work ahead.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <article
            ref={(element) => {
              blockRefs.current[0] = element;
            }}
            className="glass-panel-elevated rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4FF24]/35 bg-[#D4FF24]/10 text-[#D4FF24]">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                  Hackathon project
                </span>
                <h3 className="font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                  {HACKATHON_HIGHLIGHTS.headlineCount} {HACKATHON_HIGHLIGHTS.headlineLabel}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#9299AA]">
              {HACKATHON_HIGHLIGHTS.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {HACKATHON_HIGHLIGHTS.events.map((event) => (
                <li key={event.name} className="rounded-2xl border border-white/10 bg-[#030407]/60 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-display text-lg font-semibold text-[#F5F7FF]">{event.name}</h4>
                    <span className="rounded-full border border-[#1558C9]/35 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#7EA7F2]">
                      Participation
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#9299AA]">Project: {event.project}</p>
                  <p className="mt-1 text-xs text-[#9299AA]">{event.outcome}</p>
                  <p className="mt-3 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-[#9299AA]">
                    Event details are shown as recorded in the project repository; no award is claimed.
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <div
            ref={(element) => {
              blockRefs.current[1] = element;
            }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <article className="glass-panel-elevated rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#1558C9]" />
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7EA7F2]">
                    Education
                  </span>
                </div>
                <span className="rounded-lg border border-white/10 bg-[#030407] px-2.5 py-1 font-mono text-[10px] text-[#9299AA]">
                  Class of {EDUCATION.expectedGraduation}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F5F7FF]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#9299AA]">{EDUCATION.degree}</p>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-2 rounded-2xl border border-[#D4FF24]/25 bg-[#D4FF24]/[0.05] px-4 py-3">
                <span className="max-w-[12rem] font-mono text-[9px] uppercase leading-relaxed tracking-wider text-[#9299AA]">
                  {EDUCATION.sgpaNote}
                </span>
                <span className="font-display text-2xl font-bold text-[#D4FF24]">{EDUCATION.sgpa}</span>
              </div>
            </article>

            <article className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#D4FF24]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4FF24]">
                  Certifications &amp; Training
                </span>
              </div>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((certification) => (
                  <li
                    key={certification.title}
                    className="rounded-xl border border-white/[0.06] bg-[#030407]/55 px-4 py-3 transition hover:border-[#1558C9]/45"
                  >
                    <p className="font-display text-sm font-semibold text-[#F5F7FF]">
                      {certification.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] leading-relaxed text-[#9299AA]">
                      {certification.issuer} · {certification.domain}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
