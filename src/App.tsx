import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HorizontalScrollbar } from './components/HorizontalScrollbar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { EducationSection } from './sections/EducationSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (id === 'home' && lenisRef.current) {
      lenisRef.current.scrollTo(0);
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="portfolio-shell">
      {/* Site-Wide Animated Atmospheric Lighting */}
      <AmbientBackdrop />

      {/* Precision Custom Cursor */}
      <CustomCursor />

      {/* Custom Horizontal Scrollbar (renders dynamically when horizontal overflow exists) */}
      <HorizontalScrollbar />

      {/* Floating Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection onNavigate={handleNavigate} />
        <div className="portfolio-rest">
          <AboutSection onNavigate={handleNavigate} />
          <ExpertiseSection />
          <ExperienceSection />
          <EducationSection />
          <ProjectsSection />
          <PhilosophySection />
          <AchievementsSection />
          <ContactSection />
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
