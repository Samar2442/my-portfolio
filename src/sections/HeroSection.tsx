import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import portrait from '../assets/mypic.png';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumeDocument } from '../utils/resumeDownload';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

const IDENTITIES = [
  { id: 'developer', title: 'DEVELOPER' },
  { id: 'full-stack', title: 'FULL STACK DEVELOPER' },
  { id: 'ethical-hacker', title: 'ETHICAL HACKER' },
  { id: 'pen-tester', title: 'PENETRATION TESTER' },
  { id: 'cybersecurity', title: 'CYBERSECURITY SPECIALIST' },
  { id: 'ai-engineer', title: 'AI ENGINEER' },
];

const SEQUENCE_LINES = [
  'BUILDING INTELLIGENT SYSTEMS.',
  'ENGINEERING SECURE EXPERIENCES.',
  "EXPLORING WHAT'S NEXT.",
];

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const pinRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const portraitEntryRef = useRef<HTMLDivElement>(null);
  const lightSweepRef = useRef<HTMLDivElement>(null);
  const entryBurstRef = useRef<HTMLDivElement>(null);
  const activeStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setSequenceIndex((prev) => (prev + 1) % SEQUENCE_LINES.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    const card = pinRef.current;
    const section = sectionRef.current;
    if (!card || !section || reducedMotion) return;

    const context = gsap.context(() => {
      const titles = Array.from(section.querySelectorAll<HTMLElement>('.identity-title'));
      const characters = titles.map((title) =>
        Array.from(title.querySelectorAll<HTMLElement>('.identity-character'))
      );

      gsap.set(titles, { autoAlpha: 0, filter: 'blur(0px)' });
      gsap.set(titles[0], { autoAlpha: 1, filter: 'blur(0px)' });
      gsap.set(characters.flat(), { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)' });

      // Cinematic 3-phase portrait entrance (runs once on page load, independent of ScrollTrigger)
      const isMobile = window.matchMedia('(max-width: 640px)').matches;
      const entryDuration = isMobile ? 1.05 : 1.55;

      if (portraitEntryRef.current) {
        const entryTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        entryTl
          .fromTo(
            portraitEntryRef.current,
            {
              yPercent: isMobile ? 12 : 18,
              scale: 0.82,
              rotateX: isMobile ? 0 : 7,
              rotateY: isMobile ? 0 : -4,
              clipPath: 'inset(100% 0% 0% 0%)',
              filter: 'blur(12px) brightness(0.75)',
              autoAlpha: 0,
            },
            {
              yPercent: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              filter: 'blur(0px) brightness(1)',
              autoAlpha: 1,
              duration: entryDuration,
              clearProps: 'filter,clipPath',
            },
            0
          );

        if (entryBurstRef.current) {
          entryTl.fromTo(
            entryBurstRef.current,
            { scale: 0.55, autoAlpha: 0 },
            { scale: 1.15, autoAlpha: 0.85, duration: entryDuration * 0.55, ease: 'power2.out' },
            0.05
          ).to(
            entryBurstRef.current,
            { scale: 1, autoAlpha: 0.35, duration: entryDuration * 0.55, ease: 'power2.inOut' },
            entryDuration * 0.55
          );
        }

        if (lightSweepRef.current) {
          entryTl.fromTo(
            lightSweepRef.current,
            { xPercent: -120, autoAlpha: 0 },
            { xPercent: 130, autoAlpha: 0.75, duration: entryDuration * 0.7, ease: 'power2.inOut' },
            0.25
          ).to(
            lightSweepRef.current,
            { autoAlpha: 0, duration: 0.3 },
            entryDuration * 0.85
          );
        }
      }

      gsap.fromTo(
        characters[0],
        {
          yPercent: 45,
          autoAlpha: 0,
          filter: 'blur(8px)',
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 0.75,
          delay: 0.15,
          stagger: 0.028,
          ease: 'power3.out',
          clearProps: 'filter',
        }
      );

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top top',
          end: () => `+=${window.innerHeight * (IDENTITIES.length - 1)}`,
          pin: card,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (trigger) => {
            const stage = Math.min(
              IDENTITIES.length - 1,
              Math.round(trigger.progress * (IDENTITIES.length - 1))
            );
            if (activeStageRef.current !== stage) {
              activeStageRef.current = stage;
              setActiveStage(stage);
            }
          },
        },
      });

      for (let index = 1; index < titles.length; index += 1) {
        const previousTitle = titles[index - 1];
        const nextTitle = titles[index];
        const previousCharacters = characters[index - 1];
        const nextCharacters = characters[index];
        const transitionStart = index - 1 + 0.52;

        timeline.set(nextTitle, { autoAlpha: 1, x: '1vw', filter: 'blur(0px)' }, transitionStart);
        timeline.fromTo(
          nextCharacters,
          { yPercent: 40, autoAlpha: 0, filter: 'blur(10px)' },
          {
            yPercent: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.44,
            stagger: 0.014,
            ease: 'power2.out',
          },
          transitionStart
        );
        timeline.to(
          previousCharacters,
          {
            yPercent: -35,
            autoAlpha: 0,
            filter: 'blur(10px)',
            duration: 0.36,
            stagger: { each: 0.012, from: 'end' },
            ease: 'power2.in',
          },
          transitionStart
        );
        timeline.to(
          previousTitle,
          { autoAlpha: 0, x: '-1vw', duration: 0.36, ease: 'power2.in' },
          transitionStart
        );
        timeline.to(nextTitle, { x: 0, duration: 0.44, ease: 'power2.out' }, transitionStart);
      }

      timeline.to({}, { duration: 0.6 });
    }, card);

    return () => context.revert();
  }, [reducedMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <>
      {/* Pinned 100vh Full-Screen Hero */}
      <div className="landing-card" ref={pinRef}>
        <section
          id="home"
          ref={sectionRef}
          className="identity-hero"
          data-stage={activeStage}
          onPointerMove={handlePointerMove}
        >
          <div aria-hidden="true" className="hero-atmosphere" />
          <div aria-hidden="true" className="hero-grid" />
          <div aria-hidden="true" className="hero-pointer-light" />
          <div aria-hidden="true" className="hero-scanline" />
          <svg
            aria-hidden="true"
            className="hero-neural"
            viewBox="0 0 1200 520"
            fill="none"
          >
            <path d="M92 356 258 214l154 88 164-177 177 98 167-89" />
            <path d="m258 214 36 168 118-80 177 112 164-191 88 142" />
            <path d="m412 302 74-177m267 98 36 168" />
            {[92, 258, 294, 412, 486, 576, 753, 841, 920, 1000].map((x, index) => {
              const y = [356, 214, 382, 302, 125, 413, 223, 391, 134, 276][index];
              return <circle key={x} cx={x} cy={y} r={index % 3 === 0 ? 4 : 2.5} />;
            })}
          </svg>

          {/* Left Editorial Intro & Tagline */}
          <div className="hero-copy">
            <p className="hero-eyebrow">HI, I&apos;M SAMARESH.</p>
            <h1>
              <span>
                Engineering <em className="hero-highlight">Beyond</em>
              </span>
              <span>The Expected.</span>
            </h1>
            <p className="hero-description">
              From intelligent applications to offensive security — I turn complex technical challenges into purposeful digital systems.
            </p>

            {/* Animated text sequence */}
            <div className="hero-sequence" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={SEQUENCE_LINES[sequenceIndex]}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-sequence-line"
                >
                  {SEQUENCE_LINES[sequenceIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Location with Glowing Acid Lime Indicator */}
          <p className="hero-location">
            <span className="hero-location-dot" aria-hidden="true" />
            <span>BASED IN WEST BENGAL, INDIA.</span>
          </p>

          {/* Sparse subtle floating particles */}
          <div aria-hidden="true" className="hero-particles">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className={`hero-particle hero-particle--${(i % 4) + 1}`} />
            ))}
          </div>

          {/* Background Contrast + Oversized 6-Identity Wordmark (BEHIND Portrait) */}
          <div aria-hidden="true" className="identity-contrast-backdrop" />
          <div className="identity-wordmark" aria-hidden="true">
            {IDENTITIES.map(({ id, title }) => (
              <h2 className={`identity-title identity-title--${id}`} key={id}>
                {Array.from(title).map((character, index) => (
                  <span
                    className={`identity-character${character === ' ' ? ' is-space' : ''}`}
                    key={`${character}-${index}`}
                  >
                    {character === ' ' ? '\u00a0' : character}
                  </span>
                ))}
              </h2>
            ))}
          </div>

          {/* Constant Central Portrait IN FOREGROUND + Cobalt Halo + Cinematic Entry */}
          <div className="portrait-halo" aria-hidden="true" />
          <div ref={entryBurstRef} className="portrait-entry-burst" aria-hidden="true" />
          <div className="portrait-stage">
            <div ref={portraitEntryRef} className="portrait-entry">
              <img
                className="hero-portrait"
                src={portrait}
                alt="Samaresh Debnath"
                fetchPriority="high"
                draggable="false"
              />
              <div ref={lightSweepRef} aria-hidden="true" className="portrait-light-sweep" />
            </div>
          </div>
          <div aria-hidden="true" className="portrait-vignette" />

          <div className="hero-side-note" aria-hidden="true">
            <span>FULL STACK DEVELOPMENT</span>
            <span>OFFENSIVE SECURITY</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
          </div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span className="hero-scroll-count">
              0{activeStage + 1} <span>/ 06</span>
            </span>
            <span className="hero-scroll-label">SCROLL TO EXPLORE</span>
            <ArrowDown size={14} strokeWidth={1.5} />
          </div>

          <span className="sr-only">
            {IDENTITIES.map(({ title }) => title).join(', ')}
          </span>
        </section>
      </div>

      {/* Next Section — White Introduction Bar (revealed only AFTER the 6 pinned identities complete) */}
      <section className="about-intro" id="about">
        <div className="about-intro__inner">
          <p className="about-intro__copy">
            I&apos;m <span>Samaresh Debnath</span>, an Information Technology engineering
            student shaping digital experiences.
            <br />
            From secure systems to intelligent applications — <span>I build with intent.</span>
            <br />
            Focused on crafting seamless, high-performance software.
          </p>
          <div className="about-intro__actions">
            <MagneticButton type="button" onClick={() => onNavigate('projects')}>
              Explore My Projects <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton type="button" onClick={downloadResumeDocument}>
              Download Resume <Download size={15} />
            </MagneticButton>
            <MagneticButton type="button" onClick={() => onNavigate('contact')}>
              Let&apos;s Connect <Mail size={15} />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
};
