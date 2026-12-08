import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        timelineRef.current,
        { y: 48, opacity: 0.2 },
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
    <section id="education" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4FF24]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
              04 // Education
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
            Learning, applied to the work.
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-1.5 top-3 w-px bg-gradient-to-b from-[#D4FF24] via-[#1558C9]/50 to-transparent sm:left-3"
          />
          <article className="glass-panel-elevated relative rounded-3xl p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="absolute -left-[26px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#D4FF24] bg-[#030407] sm:-left-[34px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24]" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-5 border-b border-white/10 pb-6">
              <div>
                <div className="mb-3 flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#D4FF24]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4FF24]">
                    Undergraduate · In progress
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9299AA]">
                  {EDUCATION.institution}
                </p>
              </div>
              <span className="rounded-full border border-[#1558C9]/40 bg-[#1558C9]/10 px-3.5 py-1.5 font-mono text-xs text-[#B8C9E8]">
                Expected {EDUCATION.expectedGraduation}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#030407]/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9299AA]">
                  Current standing
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
                  {EDUCATION.currentSemester}
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4FF24]/25 bg-[#D4FF24]/[0.04] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9299AA]">
                  {EDUCATION.sgpaNote}
                </p>
                <p className="mt-2 font-display text-lg font-bold text-[#D4FF24]">
                  {EDUCATION.sgpa}
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2.5">
            <Award className="h-4 w-4 text-[#1558C9]" />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#7EA7F2]">
              Certifications &amp; Training
            </h3>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((certification) => (
              <li
                key={certification.title}
                className="glass-panel rounded-2xl border border-white/[0.06] p-4 transition hover:border-[#1558C9]/45"
              >
                <p className="font-display text-sm font-semibold text-[#F5F7FF]">
                  {certification.title}
                </p>
                <p className="mt-1 font-mono text-[10px] leading-relaxed text-[#9299AA]">
                  {certification.issuer} · {certification.domain}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
