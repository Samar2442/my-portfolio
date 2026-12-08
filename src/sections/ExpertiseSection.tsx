import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ACCENTS = {
  lime: {
    dot: 'bg-[#D4FF24]',
    label: 'text-[#D4FF24]',
    border: 'border-[#D4FF24]/35',
    selected: 'border-[#D4FF24]/70 bg-[#D4FF24]/10 text-[#F5F7FF]',
    hover: 'hover:border-[#D4FF24]/60',
    initial: 'text-[#D4FF24]',
  },
  cobalt: {
    dot: 'bg-[#1558C9]',
    label: 'text-[#1558C9]',
    border: 'border-[#1558C9]/40',
    selected: 'border-[#1558C9]/70 bg-[#1558C9]/15 text-[#F5F7FF]',
    hover: 'hover:border-[#1558C9]/70',
    initial: 'text-[#7EA7F2]',
  },
};

interface SelectedSkill {
  name: string;
  categoryId: string;
}

export const ExpertiseSection: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState<SelectedSkill | null>(null);
  const reducedMotion = useReducedMotion();

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === activeCategory);
  const selectedCategory = SKILL_CATEGORIES.find((category) => category.id === selectedSkill?.categoryId);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-skill-card]', sectionRef.current);
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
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
  }, [activeCategory, reducedMotion]);

  const selectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    setSelectedSkill(null);
  };

  return (
    <section id="expertise" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#1558C9]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4FF24]">
              02 // Technical Expertise
            </span>
          </div>
          <h2 className="max-w-4xl font-display text-3xl font-semibold text-[#F5F7FF] sm:text-5xl">
            A practical toolkit for{' '}
            <span className="font-serif-display text-[1.1em] font-normal italic text-[#D4FF24]">
              building systems.
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9299AA] sm:text-base">
            Explore the languages, frameworks, and tools represented in my project work. The interaction highlights context—not a self-assigned proficiency score.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter expertise by category">
          <button
            type="button"
            onClick={() => selectCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition ${
              activeCategory === 'all'
                ? 'border-[#D4FF24]/70 bg-[#D4FF24] font-semibold text-[#030407]'
                : 'border-white/10 bg-[#0B0F18] text-[#9299AA] hover:border-[#1558C9] hover:text-[#F5F7FF]'
            }`}
          >
            ALL AREAS
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition ${
                activeCategory === category.id
                  ? 'border-[#D4FF24]/70 bg-[#D4FF24] font-semibold text-[#030407]'
                  : 'border-white/10 bg-[#0B0F18] text-[#9299AA] hover:border-[#1558C9] hover:text-[#F5F7FF]'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div id="skill-categories" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category) => {
            const accent = ACCENTS[category.accent];

            return (
              <article
                key={category.id}
                data-skill-card
                className={`glass-panel group relative overflow-hidden rounded-2xl border border-white/[0.07] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#1558C9]/55 sm:p-6`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9299AA]">
                    {category.code}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                </div>

                <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                  {category.title}
                </h3>
                <p className="mt-1.5 min-h-10 text-xs leading-relaxed text-[#9299AA]">
                  {category.description}
                </p>

                <div className={`mt-5 rounded-xl border ${accent.border} bg-[#030407]/60 p-3.5`}>
                  <p className={`mb-3 font-mono text-[9px] uppercase tracking-[0.18em] ${accent.label}`}>
                    Workflow map
                  </p>
                  <ol className="flex flex-wrap items-center gap-y-2" aria-label={`${category.title} workflow`}>
                    {category.workflow.map((step, index) => (
                      <li key={step} className="flex items-center">
                        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-[10px] leading-tight text-[#F5F7FF]">
                          {step}
                        </span>
                        {index < category.workflow.length - 1 && (
                          <ChevronRight aria-hidden="true" className="mx-0.5 h-3 w-3 shrink-0 text-[#9299AA]" />
                        )}
                      </li>
                    ))}
                  </ol>
                  {category.workflowNote && (
                    <p className="mt-3 border-t border-white/10 pt-2.5 text-[10px] leading-relaxed text-[#9299AA]">
                      {category.workflowNote}
                    </p>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {category.skills.map((skill, index) => {
                    const isSelected =
                      selectedSkill?.name === skill && selectedSkill.categoryId === category.id;

                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={`${skill}, ${category.title}: ${category.description}`}
                        onClick={() =>
                          setSelectedSkill(isSelected ? null : { name: skill, categoryId: category.id })
                        }
                        className={`group/skill relative flex min-h-12 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4FF24] ${
                          isSelected
                            ? accent.selected
                            : `border-white/[0.08] bg-[#030407]/70 text-[#F5F7FF] ${accent.hover}`
                        }`}
                      >
                        <span className={`font-mono text-[9px] ${accent.initial}`}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs leading-tight">{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <p aria-live="polite" className="mt-5 min-h-6 text-xs text-[#9299AA]">
          {selectedSkill && selectedCategory
            ? `${selectedSkill.name} · ${selectedCategory.title} — ${selectedCategory.description}`
            : 'Select a technology card to see its portfolio category context.'}
        </p>
      </div>
    </section>
  );
};
