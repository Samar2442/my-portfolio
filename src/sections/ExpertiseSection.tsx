import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SkillCard } from '../components/SkillCard';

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

const WorkflowMotif: React.FC<{ categoryId: string }> = ({ categoryId }) => {
  if (categoryId === 'ai') {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 44" className="mb-3 h-8 w-full text-[#1558C9]">
        <path d="M22 22 75 10l45 24 48-22 50 12M75 10l8 24m37 0 48-22m0 0 8 22" fill="none" stroke="currentColor" strokeOpacity=".55" />
        {[22, 75, 83, 120, 168, 176, 218].map((cx, index) => (
          <circle key={`${cx}-${index}`} cx={cx} cy={index % 2 === 0 ? 22 : index === 1 ? 10 : 34} r="3" fill={index % 3 === 0 ? '#D4FF24' : 'currentColor'} />
        ))}
      </svg>
    );
  }

  if (categoryId === 'database') {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 44" className="mb-3 h-8 w-full text-[#1558C9]">
        <path d="M46 22h48m52 0h48M94 22l20-12m12 12 20 12" fill="none" stroke="currentColor" strokeOpacity=".6" />
        <rect x="10" y="10" width="36" height="24" rx="5" fill="#030407" stroke="currentColor" />
        <rect x="94" y="10" width="52" height="24" rx="5" fill="#030407" stroke="currentColor" />
        <circle cx="194" cy="22" r="12" fill="#030407" stroke="#D4FF24" />
        <circle cx="194" cy="22" r="3" fill="#D4FF24" />
        <text x="28" y="25" textAnchor="middle" fill="#F5F7FF" fontSize="6">SQL</text>
        <text x="120" y="25" textAnchor="middle" fill="#F5F7FF" fontSize="6">RELATIONS</text>
      </svg>
    );
  }

  if (categoryId === 'cybersecurity') {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 44" className="mb-3 h-8 w-full text-[#D4FF24]">
        <path d="M12 22h216" fill="none" stroke="currentColor" strokeOpacity=".25" />
        <path d="M18 22h56m14 0h56m14 0h56" fill="none" stroke="currentColor" strokeDasharray="3 5" strokeOpacity=".7" />
        {[18, 82, 146, 210].map((cx, index) => (
          <circle key={cx} cx={cx} cy="22" r={index === 0 || index === 3 ? 5 : 3.5} fill={index === 1 ? '#1558C9' : 'currentColor'} />
        ))}
        <path d="M104 6h32v10h-32z" fill="#030407" stroke="currentColor" />
        <text x="120" y="13" textAnchor="middle" fill="#F5F7FF" fontSize="5">AUTHORIZED SCOPE</text>
      </svg>
    );
  }

  return null;
};

export const ExpertiseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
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
      if (cards.length > 0) {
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
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current,
          { y: 8, opacity: 0.65 },
          { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }
        );
      }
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

        <div id="skill-categories" ref={gridRef} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category) => {
            const accent = ACCENTS[category.accent];

            return (
              <article
                key={category.id}
                data-skill-card
                className="glass-panel group relative rounded-2xl border border-white/[0.07] p-5 transition duration-300 hover:border-[#1558C9]/55 sm:p-6"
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
                    Workflow visualization
                  </p>
                  <WorkflowMotif categoryId={category.id} />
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
                      <SkillCard
                        key={skill}
                        skill={skill}
                        index={index}
                        categoryTitle={category.title}
                        categoryDescription={category.description}
                        selectedClass={accent.selected}
                        hoverClass={accent.hover}
                        indexClass={accent.initial}
                        selected={isSelected}
                        onSelect={() =>
                          setSelectedSkill(isSelected ? null : { name: skill, categoryId: category.id })
                        }
                      />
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
