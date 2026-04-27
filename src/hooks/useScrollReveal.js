/**
 * useScrollReveal.js — Custom hook using IntersectionObserver
 * Adds 'visible' class when element enters the viewport.
 * Usage: const ref = useScrollReveal();
 */
import { useEffect, useRef } from 'react';

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          // Once revealed, stop observing for performance
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
};

export default useScrollReveal;
