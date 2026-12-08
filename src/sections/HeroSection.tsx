import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  { id: 'cybersecurity', title: 'CYBERSECURITY' },
  { id: 'ai-engineer', title: 'AI ENGINEER' },
];

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const pinRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const card = pinRef.current;
    const section = sectionRef.current;
    if (!card || !section || reducedMotion) return;

    const context = gsap.context(() => {
      const titles = Array.from(section.querySelectorAll<HTMLElement>('.identity-title'));
      const characters = titles.map((title) =>
        Array.from(title.querySelectorAll<HTMLElement>('.identity-character'))
      );

      gsap.set(titles, { autoAlpha: 0 });
      gsap.set(titles[0], { autoAlpha: 1 });
      gsap.set(characters.flat(), { yPercent: 0, autoAlpha: 1 });
      gsap.from(characters[0], {
        yPercent: 115,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.035,
        ease: 'power3.out',
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top top',
          end: () => `+=${window.innerHeight * (IDENTITIES.length - 1)}`,
          pin: card,
          scrub: 0.8,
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
        const transitionStart = index - 1 + 0.56;

        timeline.set(nextTitle, { autoAlpha: 1, x: '2vw' }, transitionStart);
        timeline.fromTo(
          nextCharacters,
          { yPercent: 115, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.44,
            stagger: 0.018,
            ease: 'power2.out',
          },
          transitionStart
        );
        timeline.to(
          previousCharacters,
          {
            yPercent: -115,
            autoAlpha: 0,
            duration: 0.38,
            stagger: { each: 0.014, from: 'end' },
            ease: 'power2.in',
          },
          transitionStart
        );
        timeline.to(
          previousTitle,
          { autoAlpha: 0, x: '-2vw', duration: 0.38, ease: 'power2.in' },
          transitionStart
        );
        timeline.to(nextTitle, { x: 0, duration: 0.44, ease: 'power2.out' }, transitionStart);
      }

      timeline.to({}, { duration: 0.65 });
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

        <div className="hero-copy">
          <p className="hero-eyebrow">
            Hi <span aria-hidden="true" className="hero-wave">👋</span> This is Samaresh
          </p>
          <h1>
            <span>— Crafting Bold</span>
            <span>Digital Experiences.</span>
          </h1>
          <p className="hero-description">
            Building secure, scalable and intelligent digital solutions with intent.
          </p>
        </div>

        <p className="hero-location">
          <span aria-hidden="true" />
          Based in Hooghly, India
        </p>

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

        <div className="portrait-halo" aria-hidden="true" />
        <img
          className="hero-portrait"
          src={portrait}
          alt="Samaresh Debnath"
          fetchPriority="high"
          draggable="false"
        />
        <div aria-hidden="true" className="portrait-type-shade" />

        <div className="hero-side-note" aria-hidden="true">
          <span>INDEPENDENT THINKING</span>
          <span>ENGINEERED WITH INTENT</span>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span className="hero-scroll-count">
            0{activeStage + 1} <span>/ 05</span>
          </span>
          <span className="hero-scroll-label">SCROLL TO EXPLORE</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </div>

        <span className="sr-only">
          {IDENTITIES.map(({ title }) => title).join(', ')}
        </span>
      </section>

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
    </div>
  );
};
