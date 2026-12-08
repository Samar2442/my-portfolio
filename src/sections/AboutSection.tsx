import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Layers, Lock, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_PILLARS = [
  { icon: Layers, label: 'Full-Stack Architecture', detail: 'TypeScript, React, FastAPI, Rust & SQL' },
  { icon: ShieldCheck, label: 'Cybersecurity & Recon', detail: 'Vulnerability assessment & automated reporting' },
  { icon: Cpu, label: 'Applied AI & RAG', detail: 'GLiNER, pgvector, Ollama, Qwen & LLM APIs' },
  { icon: Lock, label: 'Digital Forensics', detail: 'Deterministic tooling & chain-of-custody runtimes' },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !leftRef.current || !rightRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 65, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 28%',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        rightRef.current,
        { y: 95, opacity: 0.1, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 25%',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x, y });
  };

  return (
    <section id="about-details" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Editorial Typography */}
          <div ref={leftRef} className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4FF24]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
                01 // About Me
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-[1.1] text-[#F5F7FF] sm:text-5xl">
              Engineering{' '}
              <span className="font-serif-display text-[1.12em] font-normal italic text-[#D4FF24]">
                resilient
              </span>{' '}
              software from first principles.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#9299AA] sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right: Interactive 3D Cobalt Composition */}
          <div ref={rightRef} className="lg:col-span-5" style={{ perspective: '1000px' }}>
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.4s ease' : 'none',
              }}
              className="glass-panel-elevated relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-7"
            >
              {/* Subtle Cobalt corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#1558C9]/25 blur-3xl"
              />

              <div className="relative mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1558C9]">
                    Engineering Profile
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F5F7FF]">
                    {PROFILE.name}
                  </p>
                </div>
                <span className="rounded-lg border border-[#D4FF24]/30 bg-[#D4FF24]/10 px-2.5 py-1 font-mono text-[11px] text-[#D4FF24]">
                  B.E. IT &apos;28
                </span>
              </div>

              <div className="relative space-y-3.5">
                {DOMAIN_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-[#030407]/70 p-3.5 transition hover:border-[#1558C9]/55"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0F18] text-[#D4FF24] transition group-hover:border-[#1558C9] group-hover:bg-[#1558C9]/20">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#F5F7FF]">
                          {pillar.label}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9299AA]">{pillar.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
