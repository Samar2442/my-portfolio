import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENGINEERING_PRINCIPLES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const valid = itemsRef.current.filter(Boolean);
      gsap.fromTo(
        valid,
        { y: 50, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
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
    <section id="philosophy" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#79A9A0]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#79A9A0]">
              05 // Engineering Philosophy
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F4F5F0] sm:text-5xl">
            How I design &amp; ship software.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((item, idx) => (
            <div
              key={item.index}
              ref={(el) => {
                itemsRef.current[idx] = el;
              }}
              className="glass-panel rounded-3xl p-6 transition hover:border-[#79A9A0]/40 sm:p-7"
            >
              <span className="font-mono text-xs text-[#C6F36A]">// {item.index}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#F4F5F0]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A5AAA5]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
