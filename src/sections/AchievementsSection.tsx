import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHON_HIGHLIGHTS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const AchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const valid = blockRefs.current.filter(Boolean);
      gsap.fromTo(
        valid,
        { y: 55, opacity: 0.15 },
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
            <span className="h-[1px] w-8 bg-[#C6F36A]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F36A]">
              06 // Hackathons, Education &amp; Credentials
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-5xl">
            Academic foundation &amp; competitive prototyping.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Hackathons & Activities */}
          <div
            ref={(el) => {
              blockRefs.current[0] = el;
            }}
            className="glass-panel-elevated rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C6F36A]/35 bg-[#C6F36A]/10 text-[#C6F36A]">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A5AAA5]">
                    Hackathons &amp; Activities
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F0]">
                    {HACKATHON_HIGHLIGHTS.headlineCount} {HACKATHON_HIGHLIGHTS.headlineLabel}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#A5AAA5]">
              {HACKATHON_HIGHLIGHTS.summary}
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {HACKATHON_HIGHLIGHTS.capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-white/10 bg-[#111416]/75 p-4"
                >
                  <h4 className="font-display text-sm font-semibold text-[#F4F5F0]">
                    {cap.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5AAA5]">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div
            ref={(el) => {
              blockRefs.current[1] = el;
            }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Education Card */}
            <div className="glass-panel-elevated rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#79A9A0]" />
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#79A9A0]">
                    Education
                  </span>
                </div>
                <span className="rounded-lg border border-white/10 bg-[#111416] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA5]">
                  Class of {EDUCATION.expectedGraduation}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F4F5F0]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-sm text-[#A5AAA5]">{EDUCATION.degree}</p>

              <div className="mt-5 flex items-baseline justify-between rounded-2xl border border-[#C6F36A]/25 bg-[#C6F36A]/8 px-4 py-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#A5AAA5]">
                  Verified SGPA
                </span>
                <span className="font-display text-2xl font-bold text-[#C6F36A]">
                  {EDUCATION.sgpa}
                </span>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#C6F36A]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C6F36A]">
                  Certifications &amp; Training
                </span>
              </div>

              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-xl border border-white/5 bg-[#111416]/70 px-4 py-3 transition hover:border-white/15"
                  >
                    <p className="font-display text-sm font-semibold text-[#F4F5F0]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A5AAA5]">
                      {cert.issuer} &bull; {cert.domain}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
