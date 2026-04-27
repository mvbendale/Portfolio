/**
 * Navbar.jsx — Sticky floating navigation with dark/light toggle
 * Uses anchor links for smooth scrolling between sections.
 */
import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Code2 } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Resume',     href: '#resume' },
  { label: 'Contact',    href: '#contact' },
];

const Navbar = ({ isDark, toggleTheme }) => {
  const [scrolled,      setScrolled]      = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // ── Scroll handler ──────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Determine active section via IntersectionObserver-like logic
      const sectionIds = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Prevent body scroll when mobile menu open ───────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── Desktop / Main Nav ─────────────────────────────── */}
      <nav
        aria-label="Main navigation"
        style={{
          position: 'fixed',
          top: scrolled ? '0.35rem' : '0.65rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(92%, 980px)',
          zIndex: 100,
          transition: 'top 0.3s ease',
        }}
      >
        <div
          style={{
            borderRadius: '24px',
            padding: '0.45rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
            background: scrolled ? 'var(--navbar-bg)' : 'transparent',
            border: scrolled ? '1px solid var(--border)' : '1px solid transparent',
            boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.06)' : 'none',
            transition: 'all 0.3s ease',
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
            aria-label="Go to top"
          >
            <div style={{
              padding: '0.3rem',
              borderRadius: '50%',
              background: 'rgba(59,130,246,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Code2 size={16} color="#3b82f6" />
            </div>
            <span style={{
              fontWeight: 800,
              fontSize: '0.95rem',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}>
              MB
            </span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="hidden-mobile">
            {NAV_LINKS.map(link => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link-item${isActive ? ' nav-link-active' : ''}`}
                >
                  {link.label}
                  <span className="nav-link-underline" />
                </a>
              );
            })}
          </div>

          {/* Actions: theme toggle + mobile menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {/* Theme Toggle */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              style={{
                padding: '0.35rem',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="show-mobile"
              style={{
                padding: '0.35rem',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'none', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card-hover)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Menu ─────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position: 'fixed',
          inset: 0,
          background: 'var(--bg-primary)',
          backgroundColor: 'color-mix(in srgb, var(--bg-primary) 90%, transparent)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.75rem',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'all' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      >
        <div style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: mobileOpen ? 1 : 0,
          transition: 'opacity 0.3s ease 0.1s',
        }}>
          <div style={{
            padding: '0.3rem',
            borderRadius: '50%',
            background: 'rgba(59,130,246,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Code2 size={16} color="#3b82f6" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            MB
          </span>
        </div>

        {/* Close button */}
        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            padding: '0.5rem',
            borderRadius: '50%',
            border: '1px solid transparent',
            background: 'transparent',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'flex',
          }}
        >
          <X size={20} />
        </button>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
          width: '100%',
        }}>

        {NAV_LINKS.map((link, i) => {
          const id = link.href.replace('#', '');
          const isActive = activeSection === id;
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: isActive ? 'var(--accent-blue)' : 'var(--text-primary)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              {link.label}
            </a>
          );
        })}
        </div>
      </div>

      {/* ── Scoped CSS ──────────────────────────────────────── */}
      <style>{`
        .hidden-mobile { display: flex; }
        .show-mobile   { display: none !important; }

        /* Nav link: cleaner hover state */
        .nav-link-item {
          position: relative;
          padding: 0.35rem 0.6rem;
          font-size: 0.825rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.25s ease;
        }
        .nav-link-item:hover {
          color: var(--text-primary);
        }
        .nav-link-active {
          color: var(--text-primary) !important;
          font-weight: 600;
        }

        /* Subtle active line */
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 0px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          border-radius: 1px;
          background: var(--text-primary);
          opacity: 0;
          transition: all 0.25s ease;
        }
        .nav-link-item:hover::after {
          width: 30%;
          opacity: 0.3;
        }
        .nav-link-active::after {
          width: 70%;
          opacity: 1;
        }

        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
