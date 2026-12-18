import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

/**
 * Scrolls smoothly to an in-page section ID using the active Lenis instance
 * on desktop, or falls back to native scrolling when Lenis is disabled.
 */
export function scrollToSection(sectionId: string): void {
  const selector = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
  const target = document.querySelector(selector);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target as HTMLElement, { offset: -84 });
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
}

export function scrollToTopImmediate(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}

/**
 * Initializes Lenis smooth wheel scrolling on desktop while keeping
 * native OS touch momentum scrolling (syncTouch: false) on phones and tablets.
 */
export function useLenisScroll(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
      wheelMultiplier: 1,
      allowNestedScroll: true,
      anchors: { offset: -84 },
    });

    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);
}
