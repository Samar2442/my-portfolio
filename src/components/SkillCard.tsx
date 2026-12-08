import React, { useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SkillCardProps {
  skill: string;
  index: number;
  categoryTitle: string;
  categoryDescription: string;
  selectedClass: string;
  hoverClass: string;
  indexClass: string;
  selected: boolean;
  onSelect: () => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  index,
  categoryTitle,
  categoryDescription,
  selectedClass,
  hoverClass,
  indexClass,
  selected,
  onSelect,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -4,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 4,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${skill}, ${categoryTitle}: ${categoryDescription}`}
      onClick={onSelect}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition:
          reducedMotion || (tilt.x === 0 && tilt.y === 0)
            ? 'transform 0.35s ease'
            : 'none',
      }}
      className={`group/skill relative flex min-h-12 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition duration-200 hover:-translate-y-0.5 focus-visible:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4FF24] hover:z-20 ${
        selected
          ? selectedClass
          : `border-white/[0.08] bg-[#030407]/70 text-[#F5F7FF] ${hoverClass}`
      }`}
    >
      <span className={`font-mono text-[9px] ${indexClass}`}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="text-xs leading-tight">{skill}</span>
      <span className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-0 z-30 w-56 rounded-lg border border-white/10 bg-[#030407] p-3 text-[10px] leading-relaxed text-[#9299AA] opacity-0 shadow-xl transition-opacity group-hover/skill:opacity-100 group-focus-visible/skill:opacity-100">
        {categoryDescription}
      </span>
    </button>
  );
};
