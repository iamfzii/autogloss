'use client'

import { useEffect } from 'react'

export function usePerformanceOptimizations() {
  useEffect(() => {
    // Force GPU acceleration on body element
    document.body.style.transform = 'translateZ(0)';

    // Debounce function
    const debounce = <T extends (...args: any[]) => any>(func: T, wait: number) => {
      let timeout: NodeJS.Timeout;
      return function executedFunction(...args: Parameters<T>): void {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    };

    // Smarter will-change management
    const addWillChange = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON') {
        target.style.willChange = 'transform, opacity';
      }
    };

    const removeWillChange = debounce((e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON') {
        target.style.willChange = 'auto';
      }
    }, 200);

    window.addEventListener('mouseover', addWillChange);
    window.addEventListener('mouseout', removeWillChange);

    return () => {
      window.removeEventListener('mouseover', addWillChange);
      window.removeEventListener('mouseout', removeWillChange);
    };
  }, []);
}

export function useViewTransitions() {
  // Implementation for useViewTransitions
}
