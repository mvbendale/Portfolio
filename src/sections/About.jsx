/**
 * About.jsx — Professional about section with profile, traits, and stats
 */
import { Zap, Target, Lightbulb, Users } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const TRAITS = [
  {
    icon: Zap,
    title: 'Fast Learner',
    desc: 'Quickly adapts to new technologies and frameworks to deliver solutions efficiently.',
    color: '#f59e0b',
  },
  {
    icon: Target,
    title: 'Problem Solver',
    desc: 'Approaches complex challenges with structured thinking and clean code.',
    color: '#3b82f6',
  },
  {
    icon: Lightbulb,
    title: 'Creative Builder',
    desc: 'Enjoys designing intuitive UIs and building real-world applications from scratch.',
    color: '#8b5cf6',
  },
  {
    icon: Users,
    title: 'Team Player',
    desc: 'Collaborates effectively, communicates clearly, and values shared success.',
    color: '#10b981',
  },
];

const About = () => {
  const headerRef = useScrollReveal(0.2);
  const contentRef = useScrollReveal(0.15);
  const traitsRef = useScrollReveal(0.1);

  return (
    <section
      id="about"
      aria-label="About Mayur"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orb */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '30%', right: '-5%',
        width: '500px', height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* ── Section Header ──────────────────────────── */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <span style={{ color: 'var(--accent-emerald)' }}>●</span>
            The Journey
          </div>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
          }}>
            <span className="gradient-text-white">About Me</span>
          </h2>
        </div>

        {/* ── Profile + Bio ───────────────────────────── */}
        <div
          ref={contentRef}
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            marginBottom: '4rem',
          }}
        >
          {/* Monogram identity card — replaces emoji */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>

              {/* Outer rotating ring */}
              <div aria-hidden="true" style={{
                position: 'absolute', inset: '-14px', borderRadius: '1.75rem',
                border: '1px solid rgba(91,140,255,0.2)',
                animation: 'spin-slow 25s linear infinite',
              }} />

              {/* Card */}
              <div style={{
                width: '220px', height: '220px',
                borderRadius: '1.5rem',
                background: 'linear-gradient(145deg, rgba(91,140,255,0.1) 0%, rgba(124,92,255,0.1) 100%)',
                border: '1px solid rgba(91,140,255,0.2)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 0 40px rgba(91,140,255,0.12)',
                position: 'relative',
              }}>
                {/* Monogram */}
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5B8CFF, #7C5CFF)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.6rem', fontWeight: 900, color: 'white',
                  letterSpacing: '-0.04em',
                  boxShadow: '0 8px 24px rgba(91,140,255,0.35)',
                }}>
                  MB
                </div>
                <p style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>Mayur Bendale</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>MERN Stack Developer</p>




              </div>
            </div>
          </div>

          {/* Bio text */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
              lineHeight: 1.3,
            }}>
              Passionate developer with a{' '}
              <span className="gradient-blue-purple">problem-solving</span> mindset
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '1rem',
              fontSize: '1.02rem',
            }}>
              Hi, I'm <strong style={{ color: 'var(--text-primary)' }}>Mayur Bendale</strong> — a third-year
              Computer Science student at <strong style={{ color: 'var(--text-primary)' }}>Pimpri Chinchwad
                College of Engineering and Research (PCCOE&R)</strong>, Pune, maintaining a strong academic record.
            </p>
            <p style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '1rem',
              fontSize: '1.02rem',
            }}>
              I specialize in{' '}
              <span style={{ color: '#60a5fa', fontWeight: 600 }}>MERN Stack Development</span>,
              crafting full-stack web applications that prioritize performance, scalability, and
              user experience. I'm passionate about turning real-world problems into elegant
              digital solutions.
            </p>
            <p style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              fontSize: '1.02rem',
            }}>
              Beyond code, I love exploring new tools, contributing to projects that matter,
              and constantly leveling up my engineering skills.
            </p>

            {/* Quick facts */}
            <div style={{
              marginTop: '1.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}>
              {[
                'TE · Sem VI',
                'Pune, India',
                'MERN Stack',
                'Top Performer',
              ].map(fact => (
                <span key={fact} className="tech-tag" style={{ fontSize: '0.875rem', padding: '0.4rem 1rem' }}>
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Traits Grid ────────────────────────────── */}
        <div
          ref={traitsRef}
          className="reveal reveal-stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {TRAITS.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="card"
              style={{ padding: '1.5rem' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = color + '44';
                e.currentTarget.style.boxShadow = `0 8px 30px ${color}18`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                width: '2.5rem', height: '2.5rem',
                borderRadius: '0.625rem',
                background: color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '0.875rem',
              }}>
                <Icon size={20} color={color} />
              </div>
              <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                {title}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
