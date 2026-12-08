import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0.55 (far) to 1.0 (near)
  size: number;
  tone: 'blue' | 'lime' | 'white';
}

/**
 * Sharp, minimal cyber-tech background system.
 * Combines a clean CSS perspective grid and controlled Cobalt/Lime lighting
 * with a single-loop Canvas rendering crisp multi-depth particles, outer-edge
 * circuit traces, coordinate markers, and 6-identity atmospheric transitions.
 */
export const AmbientBackdrop: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridPlaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = isMobile ? 24 : 46;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const depth = 0.55 + (i % 4) * 0.15;
      return {
        x: ((i * 193) % 100) * 0.01 * width,
        y: ((i * 137) % 100) * 0.01 * height,
        vx: (i % 2 === 0 ? 1 : -1) * (0.09 + (i % 5) * 0.03) * depth,
        vy: (i % 3 === 0 ? -1 : 1) * (0.07 + (i % 4) * 0.025) * depth,
        depth,
        size: depth > 0.85 ? 2 : 1.4,
        tone: i % 5 === 0 ? 'lime' : i % 3 === 0 ? 'white' : 'blue',
      };
    });

    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let pointerX = width * 0.5;
    let pointerY = height * 0.5;
    let currentX = pointerX;
    let currentY = pointerY;
    let smoothStage = 0;
    let radarAngle = 0;
    let time = 0;
    let rafId = 0;
    let paused = document.hidden;

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const isCenterProtected = (x: number, y: number) => {
      const inPortraitHoriz = Math.abs(x - width * 0.5) < width * (isMobile ? 0.3 : 0.2);
      const inPortraitVert = y > height * 0.18 && y < height * 0.92;
      return inPortraitHoriz && inPortraitVert;
    };

    const drawOuterTechnicalDetails = (stageVal: number, t: number) => {
      const edgePad = isMobile ? 16 : 38;
      const traceLen = isMobile ? 28 : 54;

      // Outer-edge circuit traces & coordinate markers (never behind face or headlines)
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(21, 88, 201, 0.24)';

      // Left outer circuit trace
      ctx.beginPath();
      ctx.moveTo(edgePad, height * 0.28);
      ctx.lineTo(edgePad + traceLen, height * 0.28);
      ctx.lineTo(edgePad + traceLen + 14, height * 0.28 + 14);
      ctx.lineTo(edgePad + traceLen + 14, height * 0.48);
      ctx.stroke();

      // Right outer circuit trace
      ctx.beginPath();
      ctx.moveTo(width - edgePad, height * 0.34);
      ctx.lineTo(width - edgePad - traceLen, height * 0.34);
      ctx.lineTo(width - edgePad - traceLen - 14, height * 0.34 + 14);
      ctx.lineTo(width - edgePad - traceLen - 14, height * 0.56);
      ctx.stroke();

      // Travelling data dot on outer traces
      const traceProgress = (t * 0.28) % 1;
      ctx.fillStyle = 'rgba(212, 255, 36, 0.72)';
      ctx.fillRect(
        edgePad + traceLen + 12.5,
        height * 0.28 + 14 + traceProgress * (height * 0.2 - 14),
        3,
        3
      );

      // Subtle coordinate crosshairs in outer corners
      const markers = [
        [edgePad + 10, height * 0.22],
        [width - edgePad - 10, height * 0.22],
        [edgePad + 10, height * 0.74],
        [width - edgePad - 10, height * 0.74],
      ];
      ctx.strokeStyle = 'rgba(245, 247, 255, 0.18)';
      for (const [mx, my] of markers) {
        ctx.beginPath();
        ctx.moveTo(mx - 4, my);
        ctx.lineTo(mx + 4, my);
        ctx.moveTo(mx, my - 4);
        ctx.lineTo(mx, my + 4);
        ctx.stroke();
      }

      // Stage-specific subtle technical overlays
      const wDataStreams = Math.max(0, 1 - Math.abs(stageVal - 0) * 0.85);
      const wGridScan = Math.max(0, 1 - Math.abs(stageVal - 1) * 0.85);
      const wRadar = Math.max(0, 1 - Math.abs(stageVal - 2) * 0.85);
      const wSecurity = Math.max(0, 1 - Math.abs(stageVal - 3) * 0.85);
      const wNetwork = Math.max(0, 1 - Math.abs(stageVal - 4) * 0.85);
      const wNeural = Math.max(0, 1 - Math.abs(stageVal - 5) * 0.85);

      // 01 DEVELOPER: Subtle outer vertical data streams
      if (wDataStreams > 0.05) {
        ctx.strokeStyle = `rgba(21, 88, 201, ${0.22 * wDataStreams})`;
        for (let s = 0; s < 4; s += 1) {
          const sx = s < 2 ? edgePad + 24 + s * 28 : width - edgePad - 24 - (s - 2) * 28;
          const sy = ((t * (38 + s * 9) + s * 140) % (height * 0.65)) + height * 0.15;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy + 26);
          ctx.stroke();
        }
      }

      // 02 CYBERSECURITY SPECIALIST & 04 PENETRATION TESTER: Thin horizontal scan line
      const scanStrength = Math.max(wGridScan, wSecurity * 0.85);
      if (scanStrength > 0.05) {
        const scanY = ((t * 48) % (height * 0.72)) + height * 0.14;
        const grad = ctx.createLinearGradient(0, scanY, width, scanY);
        grad.addColorStop(0, 'rgba(21, 88, 201, 0)');
        grad.addColorStop(0.18, `rgba(21, 88, 201, ${0.24 * scanStrength})`);
        grad.addColorStop(0.5, `rgba(212, 255, 36, ${0.1 * scanStrength})`);
        grad.addColorStop(0.82, `rgba(21, 88, 201, ${0.24 * scanStrength})`);
        grad.addColorStop(1, 'rgba(21, 88, 201, 0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(width, scanY);
        ctx.stroke();
      }

      // 03 ETHICAL HACKER: Minimal outer radar arc
      if (wRadar > 0.05) {
        const cx = width * 0.5;
        const cy = height * 0.5;
        const r = Math.min(width, height) * 0.44;
        ctx.strokeStyle = `rgba(21, 88, 201, ${0.16 * wRadar})`;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(212, 255, 36, ${0.32 * wRadar})`;
        ctx.beginPath();
        ctx.arc(cx, cy, r, radarAngle, radarAngle + 0.42);
        ctx.stroke();
      }

      // 04–06: Sharp connecting lines & travelling data signals in outer field
      const connectStrength = Math.max(wGridScan * 0.35, wSecurity * 0.65, wNetwork, wNeural);
      if (connectStrength > 0.05) {
        const maxDist = isMobile ? 115 : 165;
        for (let i = 0; i < particles.length; i += 1) {
          const a = particles[i];
          if (isCenterProtected(a.x, a.y)) continue;
          for (let j = i + 1; j < particles.length; j += 1) {
            const b = particles[j];
            if (isCenterProtected(b.x, b.y)) continue;
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.22 * connectStrength;
              ctx.strokeStyle =
                wNeural > 0.35 && (i + j) % 3 === 0
                  ? `rgba(212, 255, 36, ${alpha})`
                  : `rgba(21, 88, 201, ${alpha * 1.25})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();

              if ((wNetwork > 0.15 || wNeural > 0.15) && (i + j) % 6 === 0) {
                const sigT = (t * 0.5 + (i + j) * 0.19) % 1;
                const sx = a.x + (b.x - a.x) * sigT;
                const sy = a.y + (b.y - a.y) * sigT;
                ctx.fillStyle = `rgba(212, 255, 36, ${0.75 * Math.max(wNetwork, wNeural)})`;
                ctx.fillRect(sx - 1.2, sy - 1.2, 2.4, 2.4);
              }
            }
          }
        }
      }

      ctx.restore();
    };

    const tick = () => {
      rafId = 0;
      if (paused) return;

      time += 0.016;
      radarAngle += 0.011;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      if (finePointer) {
        currentX += (pointerX - currentX) * 0.08;
        currentY += (pointerY - currentY) * 0.08;
      }

      // Gentle mouse + scroll parallax on the crisp 2D grid plane
      if (gridPlaneRef.current) {
        const px = finePointer ? ((currentX / Math.max(1, width)) - 0.5) * -14 : 0;
        const py = finePointer ? ((currentY / Math.max(1, height)) - 0.5) * -14 : 0;
        const sy = -(currentScroll * 0.04) % 76;
        gridPlaneRef.current.style.transform = `translate3d(${px}px, ${py + sy}px, 0)`;
      }

      const heroStageSpan = Math.max(1, height * (isMobile ? 3.5 : 5));
      const heroProgress = Math.min(1, Math.max(0, currentScroll / heroStageSpan));
      smoothStage += (heroProgress * 5 - smoothStage) * 0.08;

      ctx.clearRect(0, 0, width, height);
      drawOuterTechnicalDetails(smoothStage, time);

      // Sharp, crisp multi-depth particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (finePointer) {
          const dx = p.x - currentX;
          const dy = p.y - currentY;
          const dist = Math.hypot(dx, dy);
          if (dist > 4 && dist < 130) {
            const push = ((130 - dist) / 130) * 0.16 * p.depth;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }

        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        if (p.y < -8) p.y = height + 8;
        if (p.y > height + 8) p.y = -8;

        const protectedArea = isCenterProtected(p.x, p.y);
        const alpha = protectedArea ? 0.12 : 0.62 * p.depth;

        ctx.fillStyle =
          p.tone === 'lime'
            ? `rgba(212, 255, 36, ${alpha * 0.85})`
            : p.tone === 'white'
              ? `rgba(245, 247, 255, ${alpha * 0.7})`
              : `rgba(21, 88, 201, ${alpha})`;

        // Sharp square/pixel particles instead of blurry circles
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (finePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030407]">
      {/* Controlled Radial Lighting (Cobalt behind portrait, subtle Lime at outer edges) */}
      <div className="cyber-lighting-base" />

      {/* Crisp Interactive Digital Grid & Perspective Depth Floor */}
      <div ref={gridPlaneRef} className="cyber-grid-plane" />
      <div className="cyber-perspective-floor" />

      {/* Sharp Particles, Outer Circuit Traces & 6-Identity Atmosphere */}
      {!reducedMotion && <canvas ref={canvasRef} className="absolute inset-0" />}
    </div>
  );
};
