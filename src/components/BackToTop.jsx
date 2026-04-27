/**
 * BackToTop.jsx — Floating button that appears after scrolling 400px
 */
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      id="back-to-top"
      onClick={scrollTop}
      aria-label="Scroll back to top"
      className={visible ? 'visible' : ''}
      title="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
};

export default BackToTop;
