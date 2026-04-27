/**
 * Resume.jsx — Clean resume section (no fake PDF viewer)
 * Shows a professional summary card, key highlights, and a real download CTA.
 * The fake embedded PDF has been removed — it was broken and embarrassing.
 */
import { Download, FileText, GraduationCap, Code2, ExternalLink } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import useStaggerReveal from '../hooks/useStaggerReveal';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    color: '#5B8CFF',
    label: 'Education',
    value: 'B.E. Computer Science',
    sub: 'PCCOE&R, Pune',
  },
  {
    icon: Code2,
    color: '#7C5CFF',
    label: 'Specialization',
    value: 'MERN Stack Development',
    sub: 'React · Node · Express · MongoDB',
  },
];

const EXPERIENCE_LINES = [
  { proof: 'Developed a full-stack Job Portal using the MERN stack, Redux Toolkit, and secure RBAC' },
  { proof: 'Built an ML-powered Fake News Detection System with Python, FastAPI, and NLP pipelines' },
  { proof: 'Engineered a polished Gemini Clone using React and Vite with a modular component architecture' },
  { proof: 'Created a Smart Farmer Marketplace connecting farmers with buyers via a MERN-based platform' },
  { proof: 'Strong in DSA, DBMS, OS, Computer Networks — core CS subjects at PCCOE&R' },
];

const Resume = () => {
  const headerRef = useScrollReveal(0.15);
  const highlightRef = useStaggerReveal(0.1, 90);
  const proofRef = useScrollReveal(0.1);

  return (
    <section
      id="resume"
      aria-label="Resume"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orb */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '15%', left: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(91,140,255,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="section-container" style={{ maxWidth: '800px' }}>

        {/* ── Header ──────────────────────────────────────────── */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '1.25rem' }}>
            <FileText size={13} color="var(--accent-blue)" />
            Quick Snapshot
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
          }}>
            <span className="gradient-text-white">My Resume</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            lineHeight: 1.7,
            maxWidth: '480px',
            margin: '0 auto 2rem',
          }}>
            Third-year CS student at PCCOE&R with hands-on experience in full-stack web development.
          </p>

          {/* Download — the real CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <a
              id="resume-download"
              href="/Mayur_Bendale_Resume.pdf"
              download="Mayur_Bendale_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{
                fontSize: '1rem',
                display: 'inline-flex',
                background: undefined,
                color: undefined,
                borderColor: undefined,
                pointerEvents: 'auto',
                opacity: 1,
              }}
              aria-label="Download Mayur Bendale's Resume"
            >
              <Download size={18} />
              Download Resume PDF
            </a>
          </div>
        </div>

        {/* ── 4-cell Highlights ───────────────────────────────── */}
        <div
          ref={highlightRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3rem',
            maxWidth: '650px',
            margin: '0 auto 3rem',
          }}
        >
          {HIGHLIGHTS.map((highlight) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.label}
                className="card"
                style={{ padding: '1.25rem', display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = highlight.color + '44';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={{
                  width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem',
                  background: highlight.color + '18', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={16} color={highlight.color} />
                </div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
                    {highlight.label}
                  </p>
                  <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                    {highlight.value}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: highlight.color, fontWeight: 500 }}>
                    {highlight.sub}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── What I've built / proof section ─────────────────── */}
        <div
          ref={proofRef}
          className="reveal glass-strong"
          style={{ borderRadius: '1.25rem', padding: '2rem', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, #5B8CFF, #7C5CFF)',
          }} />

          <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem', marginBottom: '1.25rem' }}>
            What I've built &amp; learned
          </h3>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {EXPERIENCE_LINES.map(({ proof }, i) => (
              <li key={i} style={{
                display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
                fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6,
              }}>
                <span style={{
                  width: '18px', height: '18px', borderRadius: '50%',
                  background: 'rgba(91,140,255,0.15)', border: '1px solid rgba(91,140,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, marginTop: '1px',
                  fontSize: '0.65rem', color: '#5B8CFF', fontWeight: 700,
                }}>
                  {i + 1}
                </span>
                {proof}
              </li>
            ))}
          </ul>

          <div style={{
            marginTop: '1.75rem', paddingTop: '1.5rem',
            borderTop: '1px solid var(--border)',
            display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Full details in the downloadable PDF above.
            </p>
            <a
              href="https://github.com/mayurbendale2006"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1.1rem' }}
            >
              <ExternalLink size={14} />
              View GitHub
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;
