import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExpertiseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const reducedMotion = useReducedMotion();

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length === 0) return;

      gsap.fromTo(
        validCards,
        { y: 50, opacity: 0.14, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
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
  }, [reducedMotion, activeCategory]);

  return (
    <section id="expertise" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#1558C9]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
                02 // Technical Expertise
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
              Systems depth across{' '}
              <span className="font-serif-display text-[1.1em] font-normal italic text-[#D4FF24]">
                security
              </span>{' '}
              &amp; AI.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                activeCategory === 'all'
                  ? 'border-[#D4FF24]/60 bg-[#D4FF24] font-semibold text-[#030407]'
                  : 'border-white/10 bg-[#0B0F18] text-[#9299AA] hover:border-[#1558C9] hover:text-[#F5F7FF]'
              }`}
            >
              ALL ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                  activeCategory === cat.id
                    ? 'border-[#D4FF24]/60 bg-[#D4FF24] font-semibold text-[#030407]'
                    : 'border-white/10 bg-[#0B0F18] text-[#9299AA] hover:border-[#1558C9] hover:text-[#F5F7FF]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const isLime = category.accent === 'lime';
            const dotColor = isLime ? 'bg-[#D4FF24]' : 'bg-[#1558C9]';

            return (
              <div
                key={category.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`glass-panel group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-[#1558C9]/60 ${
                  category.id === 'systems' && visibleCategories.length === 7 ? 'lg:col-span-3' : ''
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9299AA]">
                    {category.code}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                </div>

                <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9299AA]">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#030407]/85 px-2.5 py-1 font-mono text-xs text-[#F5F7FF] transition hover:border-[#D4FF24]/60 hover:text-[#D4FF24]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
