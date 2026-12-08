import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Clock, Shield } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 65, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'top 30%',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4FF24]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
              03 // Experience &amp; Internships
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F5F7FF] sm:text-5xl">
            Learning through applied security work.
          </h2>
        </div>

        <div ref={cardRef} className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div className="absolute bottom-2 left-1.5 top-2 w-px bg-gradient-to-b from-[#D4FF24] via-[#1558C9]/50 to-transparent sm:left-3" />

          {EXPERIENCE_ITEMS.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline Node */}
              <span className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#D4FF24] bg-[#030407] sm:-left-[34px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24]" />
              </span>

              <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Shield className="h-4 w-4 text-[#D4FF24]" />
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4FF24]">
                        {item.company}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
                      {item.role}
                    </h3>
                  </div>

                  <span className="rounded-full border border-[#1558C9]/45 bg-[#1558C9]/10 px-3.5 py-1.5 font-mono text-xs text-[#9299AA]">
                    {item.status}
                  </span>
                </div>

                <dl className="mt-5 grid gap-3 border-b border-white/10 pb-5 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#9299AA]">Period</dt>
                    <dd className="mt-1 text-[#F5F7FF]">{item.period}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#9299AA]">Work mode</dt>
                    <dd className="mt-1 text-[#F5F7FF]">{item.mode}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#9299AA]">Programme</dt>
                    <dd className="mt-1 text-[#F5F7FF]">{item.reference}</dd>
                  </div>
                </dl>

                <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#A5AAA5] sm:text-base">
                  {item.summary}
                </p>

                {/* Clearly distinguish Completed Work vs Ongoing Assignments */}
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#111416]/75 p-5">
                    <div className="mb-3.5 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#D4FF24]" />
                      <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FF]">
                        Completed Work
                      </h4>
                    </div>
                    <ul className="space-y-3 text-sm text-[#A5AAA5]">
                      {item.completedWork.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4FF24]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#111416]/75 p-5">
                    <div className="mb-3.5 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#1558C9]" />
                      <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FF]">
                        Ongoing Assignments
                      </h4>
                    </div>
                    <ul className="space-y-3 text-sm text-[#A5AAA5]">
                      {item.ongoingAssignments.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1558C9]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#A5AAA5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#9299AA]">
                  Work described here is programme-based and lab/supervised in scope; no client engagement or production penetration test is claimed.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
