/**
 * useStaggerReveal.js — Applies staggered IntersectionObserver animation
 * to each direct child of the container ref independently.
 *
 * Usage:
 *   const containerRef = useStaggerReveal(0.15, 120);
 *   <div ref={containerRef}> ... children ... </div>
 */
import { useEffect, useRef } from 'react';

const useStaggerReveal = (threshold = 0.15, staggerMs = 100) => {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = Array.from(container.children);

    // Pre-set each child to be subtly shifted but fully visible for screenshot readiness
    children.forEach((child, i) => {
      child.style.opacity    = '1';
      child.style.transform  = 'translateY(12px)';
      child.style.transition = `transform 0.65s ease ${i * staggerMs}ms`;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach(child => {
            child.style.transform = 'translateY(0)';
          });
          observer.unobserve(container);
        }
      },
      { threshold }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [threshold, staggerMs]);

  return ref;
};

export default useStaggerReveal;
