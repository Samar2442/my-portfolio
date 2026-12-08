import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Download, Mail, MapPin, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumeDocument } from '../utils/resumeDownload';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { y: 60, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-elevated relative overflow-hidden rounded-3xl p-7 sm:p-12">
          {/* Subtle atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C6F36A]/10 blur-[100px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12">
            {/* Left: Headline & Direct Channels */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C6F36A]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F36A]">
                  07 // Let&apos;s Connect
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold leading-tight text-[#F4F5F0] sm:text-5xl">
                Have an Interesting Idea?
                <span className="mt-1 block text-[#C6F36A]">
                  Let&apos;s Build Something Extraordinary.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A5AAA5] sm:text-base">
                Open to software engineering, cybersecurity, and AI development internships or collaborative technical builds.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111416]/80 px-4 py-3.5 text-sm text-[#F4F5F0] transition hover:border-[#C6F36A]/45"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#C6F36A]" />
                    <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A5AAA5]" />
                </a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111416]/80 px-4 py-3.5 text-sm text-[#F4F5F0] transition hover:border-[#C6F36A]/45"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4 text-[#F4F5F0]" />
                      <span className="font-mono text-xs">GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5AAA5]" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111416]/80 px-4 py-3.5 text-sm text-[#F4F5F0] transition hover:border-[#79A9A0]/45"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4 text-[#79A9A0]" />
                      <span className="font-mono text-xs">LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5AAA5]" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A5AAA5]">
                    <MapPin className="h-3.5 w-3.5 text-[#79A9A0]" />
                    {PROFILE.location}
                  </span>

                  <MagneticButton
                    onClick={downloadResumeDocument}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C6F36A]/35 bg-[#C6F36A]/10 px-4 py-2 font-mono text-xs font-medium text-[#C6F36A] transition hover:bg-[#C6F36A] hover:text-[#0B0D0F]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Resume</span>
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Right: Inquiry Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/10 bg-[#0B0D0F]/75 p-6"
              >
                <div className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#A5AAA5]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Recruiter / Collaborator"
                      className="w-full rounded-xl border border-white/10 bg-[#111416] px-4 py-3 text-sm text-[#F4F5F0] placeholder-[#6E7470] outline-none transition focus:border-[#C6F36A]/60"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#A5AAA5]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#111416] px-4 py-3 text-sm text-[#F4F5F0] placeholder-[#6E7470] outline-none transition focus:border-[#C6F36A]/60"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#A5AAA5]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                      placeholder="Tell me about the role, project, or security/AI challenge..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#111416] px-4 py-3 text-sm text-[#F4F5F0] placeholder-[#6E7470] outline-none transition focus:border-[#C6F36A]/60"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C6F36A] px-5 py-3.5 font-display text-sm font-semibold text-[#0B0D0F] transition hover:bg-[#A8D84E]"
                  >
                    {submitted ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Opening Email Client...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
