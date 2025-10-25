'use client'

import { useEffect, useRef } from 'react'

export function useSmoothScroll() {
  const scrollRaf = useRef<number | null>(null);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (scrollRaf.current) {
        cancelAnimationFrame(scrollRaf.current);
      }

      const scrollAmount = e.deltaY;
      let currentScroll = window.scrollY;
      const targetScroll = currentScroll + scrollAmount;
      const duration = 800; // ms
      const startTime = performance.now();

      function scroll() {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic

        window.scrollTo(0, currentScroll + (targetScroll - currentScroll) * ease);

        if (progress < 1) {
          scrollRaf.current = requestAnimationFrame(scroll);
        }
      }

      scroll();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (scrollRaf.current) {
        cancelAnimationFrame(scrollRaf.current);
      }
    };
  }, []);
}

export function useHighRefreshRate() {
  const isHighRefreshRate = useRef(false);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    const checkRefreshRate = () => {
      const now = performance.now();
      frameCount++;
      if (now - lastTime > 1000) {
        if (frameCount > 90) {
          isHighRefreshRate.current = true;
        }
        lastTime = now;
        frameCount = 0;
      }
      if (document.hidden) return; // Stop when tab is not active
      requestAnimationFrame(checkRefreshRate);
    };

    const rafId = requestAnimationFrame(checkRefreshRate);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return isHighRefreshRate;
}