import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import portrait from '../assets/mypic.png';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Persistent, single-instance HeroPortrait component.
 * Plays the Acid Lime cinematic entrance once on mount and remains permanently
 * visible across all six scroll-driven identity transitions.
 */
export const HeroPortrait: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitEntryRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const lightSweepRef = useRef<HTMLDivElement>(null);
  const entryBurstRef = useRef<HTMLDivElement>(null);
  const limeSparkRef = useRef<HTMLDivElement>(null);
  const limeRaysRef = useRef<HTMLDivElement>(null);
  const lensFlareRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [imageReady, setImageReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    return !isMobile && reducedMotion;
  });

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      const raf = requestAnimationFrame(() => setImageReady(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.matchMedia('(max-width: 640px)').matches;

    // Desktop (>= 641px): keep exact existing behavior
    if (!isMobile && reducedMotion) {
      const raf = requestAnimationFrame(() => setIntroComplete(true));
      return () => cancelAnimationFrame(raf);
    }

    // On mobile, wait until the portrait PNG is loaded so the reveal isn't missed on cellular networks
    if (isMobile && !imageReady) {
      return;
    }

    if (!containerRef.current || !portraitEntryRef.current) {
      const raf = requestAnimationFrame(() => setIntroComplete(true));
      return () => cancelAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => setIntroComplete(true),
      });

      // PHASE 1 (0.0 - 0.4s): Portrait completely invisible; electric-lime ignition begins
      tl.set(portraitEntryRef.current, {
        autoAlpha: 0,
        yPercent: isMobile ? 8 : 6,
        scale: 0.92,
        clipPath: 'inset(0% 0% 100% 0%)',
        filter: 'blur(10px) brightness(0.85)',
      });

      if (limeSparkRef.current) {
        tl.fromTo(
          limeSparkRef.current,
          { scale: 0.15, autoAlpha: 0 },
          { scale: 1.35, autoAlpha: 1, duration: 0.55, ease: 'power2.out' },
          0.35
        ).to(
          limeSparkRef.current,
          { scale: 2.3, autoAlpha: 0, duration: 0.9, ease: 'power2.inOut' },
          1.0
        );
      }

      // PHASE 2 (0.45 - 1.2s): Yellow light beam, blue atmospheric glow & volumetric rays
      if (entryBurstRef.current) {
        tl.fromTo(
          entryBurstRef.current,
          { scale: 0.35, autoAlpha: 0 },
          { scale: 1.15, autoAlpha: 0.9, duration: 0.65, ease: 'power2.out' },
          0.45
        ).to(
          entryBurstRef.current,
          { scale: 1, autoAlpha: 0.36, duration: 0.95, ease: 'power2.inOut' },
          1.95
        );
      }

      if (limeRaysRef.current) {
        tl.fromTo(
          limeRaysRef.current,
          { scaleY: 0.25, scaleX: 0.7, autoAlpha: 0 },
          { scaleY: 1.05, scaleX: 1, autoAlpha: 0.75, duration: 0.7, ease: 'power2.out' },
          0.55
        ).to(
          limeRaysRef.current,
          { autoAlpha: 0.16, duration: 0.9, ease: 'power2.inOut' },
          1.9
        );
      }

      if (lensFlareRef.current) {
        tl.fromTo(
          lensFlareRef.current,
          { scaleX: 0.15, autoAlpha: 0 },
          { scaleX: 1.15, autoAlpha: 0.95, duration: 0.55, ease: 'power2.out' },
          0.7
        ).to(
          lensFlareRef.current,
          { scaleX: 0.85, autoAlpha: 0, duration: 0.85, ease: 'power2.inOut' },
          1.6
        );
      }

      // PHASE 3 (0.95 - 2.35s): Vertical light sweep uncovers original portrait
      if (lightSweepRef.current) {
        tl.fromTo(
          lightSweepRef.current,
          { yPercent: -110, autoAlpha: 0 },
          { yPercent: 120, autoAlpha: 0.85, duration: 1.05, ease: 'power2.inOut' },
          0.95
        ).to(lightSweepRef.current, { autoAlpha: 0, duration: 0.3 }, 1.85);
      }

      // PHASE 4: Portrait settles permanently at opacity: 1, clipPath: inset(0% 0% 0% 0%)
      tl.to(
        portraitEntryRef.current,
        {
          autoAlpha: 1,
          yPercent: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'blur(0px) brightness(1)',
          duration: 1.35,
          ease: 'power3.out',
        },
        1.0
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, imageReady]);

  return (
    <div ref={containerRef} className="portrait-layer-root" aria-hidden="false">
      {/* Z-INDEX 2: Blue and electric-lime lighting behind portrait */}
      <div className="portrait-halo" aria-hidden="true" />
      <div ref={entryBurstRef} className="portrait-entry-burst" aria-hidden="true" />
      <div ref={limeRaysRef} className="portrait-lime-rays" aria-hidden="true" />
      <div ref={limeSparkRef} className="portrait-lime-spark" aria-hidden="true" />
      <div ref={lensFlareRef} className="portrait-lens-flare" aria-hidden="true" />

      {/* Z-INDEX 4: Permanent foreground original portrait */}
      <div className="portrait-stage">
        <div
          ref={portraitEntryRef}
          className={`portrait-entry${introComplete ? ' is-settled' : ''}`}
        >
          <img
            ref={imgRef}
            className="hero-portrait"
            src={portrait}
            alt="Samaresh Debnath"
            fetchPriority="high"
            draggable="false"
            onLoad={() => setImageReady(true)}
          />
          <div ref={lightSweepRef} aria-hidden="true" className="portrait-light-sweep" />
        </div>
      </div>

      {/* Subtle dark bottom fade */}
      <div aria-hidden="true" className="portrait-vignette" />
    </div>
  );
};
