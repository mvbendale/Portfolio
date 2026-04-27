/**
 * ScrollProgress.jsx — Slim top-of-page scroll progress indicator bar
 * Fills from left to right as the user scrolls down the page.
 */
import { useState, useEffect } from 'react';

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop    = window.scrollY;
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
      const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      id="scroll-progress-track"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 9999,
        background: 'rgba(255,255,255,0.05)',
      }}
    >
      <div
        id="scroll-progress-bar"
        style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)',
          backgroundSize: '200% 100%',
          transition: 'width 0.1s linear',
          boxShadow: '0 0 10px rgba(59,130,246,0.6), 0 0 20px rgba(139,92,246,0.4)',
          borderRadius: '0 2px 2px 0',
        }}
      />
    </div>
  );
};

export default ScrollProgress;
