import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HorizontalScrollbarProps {
  /** Optional ref to a specific horizontal scroll container; defaults to document.documentElement */
  targetRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Minimal, cinematic horizontal scrollbar synchronized via ResizeObserver and Pointer Events.
 * Automatically appears only when horizontal overflow exists, supporting mouse drag,
 * touch drag, track click, keyboard navigation, and mobile safe-area insets.
 */
export const HorizontalScrollbar: React.FC<HorizontalScrollbarProps> = ({
  targetRef,
  className = '',
}) => {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [metrics, setMetrics] = useState({
    hasOverflow: false,
    thumbWidthPct: 100,
    thumbLeftPct: 0,
    scrollLeft: 0,
    maxScroll: 0,
  });

  const getScrollElement = useCallback((): HTMLElement => {
    return targetRef?.current ?? document.documentElement;
  }, [targetRef]);

  const syncMetrics = useCallback(() => {
    const el = getScrollElement();
    const isRoot = el === document.documentElement;
    const clientWidth = isRoot ? window.innerWidth : el.clientWidth;
    const scrollWidth = el.scrollWidth;
    const scrollLeft = isRoot ? window.scrollX || el.scrollLeft : el.scrollLeft;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const hasOverflow = maxScroll > 1;

    if (!hasOverflow) {
      setMetrics((prev) =>
        prev.hasOverflow
          ? { hasOverflow: false, thumbWidthPct: 100, thumbLeftPct: 0, scrollLeft: 0, maxScroll: 0 }
          : prev
      );
      return;
    }

    const rawWidthPct = (clientWidth / scrollWidth) * 100;
    const thumbWidthPct = Math.max(12, Math.min(92, rawWidthPct));
    const availablePct = 100 - thumbWidthPct;
    const thumbLeftPct = maxScroll > 0 ? (scrollLeft / maxScroll) * availablePct : 0;

    setMetrics({
      hasOverflow: true,
      thumbWidthPct,
      thumbLeftPct,
      scrollLeft: Math.round(scrollLeft),
      maxScroll: Math.round(maxScroll),
    });
  }, [getScrollElement]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = getScrollElement();
    const isRoot = el === document.documentElement;
    const scrollTarget: EventTarget = isRoot ? window : el;

    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        scheduleSync();
      });
    };

    scheduleSync();

    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(el);
    if (isRoot && document.body) {
      resizeObserver.observe(document.body);
    }

    scrollTarget.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      scrollTarget.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [getScrollElement, syncMetrics]);

  const scrollToPosition = useCallback(
    (nextLeft: number, smooth = false) => {
      const el = getScrollElement();
      const isRoot = el === document.documentElement;
      const clamped = Math.max(0, Math.min(metrics.maxScroll, nextLeft));
      const behavior: ScrollBehavior = smooth && !reducedMotion ? 'smooth' : 'auto';

      if (isRoot) {
        window.scrollTo({ left: clamped, top: window.scrollY, behavior });
      } else {
        el.scrollTo({ left: clamped, top: el.scrollTop, behavior });
      }
    },
    [getScrollElement, metrics.maxScroll, reducedMotion]
  );

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const el = getScrollElement();
    const isRoot = el === document.documentElement;
    const currentLeft = isRoot ? window.scrollX || el.scrollLeft : el.scrollLeft;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: currentLeft,
    };
    setIsDragging(true);
    document.body.classList.add('is-x-scrollbar-dragging');
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.active || !trackRef.current) return;
      const trackWidth = trackRef.current.clientWidth;
      const usableTrack = trackWidth * (1 - metrics.thumbWidthPct / 100);
      if (usableTrack <= 0) return;

      const deltaX = e.clientX - dragStateRef.current.startX;
      const scrollDelta = (deltaX / usableTrack) * metrics.maxScroll;
      scrollToPosition(dragStateRef.current.startScrollLeft + scrollDelta, false);
    };

    const handlePointerEnd = () => {
      dragStateRef.current.active = false;
      setIsDragging(false);
      document.body.classList.remove('is-x-scrollbar-dragging');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
      document.body.classList.remove('is-x-scrollbar-dragging');
    };
  }, [isDragging, metrics.maxScroll, metrics.thumbWidthPct, scrollToPosition]);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current || dragStateRef.current.active) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    scrollToPosition(clickRatio * metrics.maxScroll, true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!metrics.hasOverflow) return;
    const step = Math.max(48, Math.round(metrics.maxScroll * 0.08));
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToPosition(metrics.scrollLeft + step, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToPosition(metrics.scrollLeft - step, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToPosition(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToPosition(metrics.maxScroll, true);
    }
  };

  if (!metrics.hasOverflow) {
    return null;
  }

  return (
    <div
      className={`x-scrollbar-shell ${isDragging ? 'is-dragging' : ''} ${className}`}
      aria-hidden={false}
    >
      <div
        ref={trackRef}
        role="scrollbar"
        tabIndex={0}
        aria-label="Horizontal page scroll"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={metrics.maxScroll}
        aria-valuenow={metrics.scrollLeft}
        onClick={handleTrackClick}
        onKeyDown={handleKeyDown}
        className="x-scrollbar-track"
      >
        <span className="x-scrollbar-tick x-scrollbar-tick--start" aria-hidden="true" />
        <div
          onPointerDown={handleThumbPointerDown}
          style={{
            width: `${metrics.thumbWidthPct}%`,
            left: `${metrics.thumbLeftPct}%`,
          }}
          className="x-scrollbar-thumb"
        />
        <span className="x-scrollbar-tick x-scrollbar-tick--end" aria-hidden="true" />
      </div>
    </div>
  );
};
