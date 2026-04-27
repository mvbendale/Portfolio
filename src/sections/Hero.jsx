/**
 * Hero.jsx — Full-screen immersive landing section
 * Features: animated particles, typing effect, gradient headline,
 * CTA buttons, and floating stats cards.
 */
import { ArrowRight, Download, Sparkles, Code, Database, Briefcase } from 'lucide-react';
import useTypingEffect from '../hooks/useTypingEffect';

/* ── Hero Section ────────────────────────────────────────────── */
const TYPING_STRINGS = [
  'Computer Science Student',
  'MERN Stack Developer',
  'Problem Solver',
  'Full-Stack Enthusiast',
];

const STATS = [
  { icon: Code, label: '5+ Projects', sub: 'Full-Stack', color: '#3b82f6' },
  { icon: Database, label: 'High Performance', sub: 'Academic Excellence', color: '#10b981' },
  { icon: Briefcase, label: 'TE Year', sub: 'PCCOE&R, Pune', color: '#8b5cf6' },
];

const Hero = () => {
  const typingText = useTypingEffect(TYPING_STRINGS, 85, 55, 2000);

  const handleViewProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Hero — Introduction"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '6rem',
        paddingBottom: '3rem',
      }}
    >

      {/* Decorative orbs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '15%', left: '10%',
        width: '400px', height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float 7s ease-in-out infinite',
        zIndex: 0,
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '15%', right: '10%',
        width: '350px', height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float-slow 9s ease-in-out infinite',
        zIndex: 0,
      }} />

      {/* ── Hero Content ─────────────────────────────────── */}
      <div
        className="section-container"
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: '900px',
          animation: 'fadeInUp 0.8s ease both',
        }}
      >


        {/* Main Headline */}
        <h1 style={{
          fontSize: 'clamp(1.75rem, 7.5vw, 4.5rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          marginBottom: '0.75rem',
        }}>
          <span className="gradient-text-white" style={{ display: 'block', marginBottom: '0.15em' }}>
            Hi, I'm Mayur
          </span>
          <span className="gradient-blue-purple">
            Bendale
          </span>
        </h1>

        {/* Typing Effect */}
        <div style={{
          fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          marginBottom: '1rem',
          minHeight: '2rem',
          fontFamily: "'JetBrains Mono', monospace",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0',
        }}>
          <span style={{ color: '#60a5fa' }}>{'> '}</span>
          <span>{typingText}</span>
          <span className="typing-cursor" />
        </div>

        {/* Tagline */}
        <p style={{
          fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)',
          color: 'var(--text-secondary)',
          maxWidth: '550px',
          margin: '0 auto 2rem',
          lineHeight: 1.6,
          fontWeight: 400,
          animation: 'fadeInUp 0.8s 0.3s ease both',
          opacity: 0,
        }}>
          I build <span style={{ color: '#60a5fa', fontWeight: 600 }}>scalable</span>,{' '}
          <span style={{ color: '#a78bfa', fontWeight: 600 }}>efficient</span>, and{' '}
          <span style={{ color: '#34d399', fontWeight: 600 }}>user-focused</span> digital solutions.
        </p>

        {/* CTA Buttons */}
        <div
          className="hero-cta-group"
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '3rem',
            animation: 'fadeInUp 0.8s 0.4s ease both',
            opacity: 0,
          }}
        >
          <button
            id="hero-view-projects"
            onClick={handleViewProjects}
            className="btn-primary"
            style={{ fontSize: '1rem' }}
          >
            View Projects
            <ArrowRight size={18} />
          </button>
          <a
            id="hero-download-resume"
            href="/Mayur_Bendale_Resume.pdf"
            download="Mayur_Bendale_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            style={{ fontSize: '1rem' }}
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          maxWidth: '600px',
          margin: '0 auto',
          animation: 'fadeInUp 0.8s 0.6s ease both',
          opacity: 0,
        }}>
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="glass"
                style={{
                  padding: '1.25rem 1rem',
                  borderRadius: '1rem',
                  textAlign: 'center',
                  transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px) scale(1.04)';
                  e.currentTarget.style.borderColor = stat.color + '44';
                  e.currentTarget.style.boxShadow = `0 12px 30px ${stat.color}22`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  width: '2.25rem', height: '2.25rem',
                  borderRadius: '50%',
                  background: stat.color + '18',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 0.6rem',
                }}>
                  <Icon size={16} color={stat.color} />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {stat.sub}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          opacity: 0.5,
          animation: 'float 2.5s ease-in-out infinite',
        }}
      >
        <div style={{
          width: '24px', height: '38px',
          border: '2px solid var(--border)',
          borderRadius: '12px',
          display: 'flex', justifyContent: 'center', paddingTop: '6px',
        }}>
          <div style={{
            width: '4px', height: '8px',
            background: 'var(--accent-blue)',
            borderRadius: '2px',
            animation: 'float 1.5s ease-in-out infinite',
          }} />
        </div>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
          SCROLL
        </span>
      </div>

      {/* blink keyframe inline (for status badge) */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
