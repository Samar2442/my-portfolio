import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'expertise', label: 'EXPERTISE' },
  { id: 'contact', label: 'CONTACT' },
];

interface NavbarProps {
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 150) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`portfolio-header fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'is-scrolled py-2.5' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto px-4 transition-all duration-500 sm:px-6 ${
          scrolled ? 'max-w-5xl' : 'max-w-7xl lg:px-8'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl border transition-all duration-500 ${
            scrolled
              ? 'border-white/12 bg-[#030407]/88 px-4 py-2 shadow-[0_14px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-5'
              : 'border-white/[0.06] bg-[#030407]/45 px-4 py-2.5 backdrop-blur-md sm:px-6'
          }`}
        >
          {/* Logo remains visible */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left"
          >
            <span className="font-display text-lg font-semibold tracking-[-0.06em] text-[#F5F7FF] transition group-hover:text-[#D4FF24]">
              Samaresh<span className="ml-0.5 align-top text-[9px] font-normal text-[#D4FF24]">™</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="primary-links hidden items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#D4FF24]' : 'text-[#9299AA] hover:text-[#F5F7FF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#D4FF24]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Connect CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <MagneticButton
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4FF24]/45 bg-[#D4FF24] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#030407] transition hover:border-[#D4FF24] hover:bg-[#D4FF24]/90 sm:gap-2 sm:rounded-xl sm:px-3.5 sm:text-[11px]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="nav-toggle flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0B0F18] text-[#F5F7FF]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="glass-panel-elevated mobile-drawer mt-2 rounded-2xl p-4">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left font-mono text-xs tracking-[0.14em] transition ${
                      isActive
                        ? 'bg-[#D4FF24]/12 text-[#D4FF24]'
                        : 'text-[#9299AA] hover:bg-white/5 hover:text-[#F5F7FF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF24]" />}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#D4FF24] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#030407]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
