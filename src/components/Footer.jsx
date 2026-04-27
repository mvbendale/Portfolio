/**
 * Footer.jsx — Site footer with social links and branding
 */
import { Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/mayurbendale2006',
    icon: Github,
    hoverColor: '#e2e8f0',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/mayurbendale',
    icon: Linkedin,
    hoverColor: '#3b82f6',
  },
  {
    label: 'Email',
    href: 'mailto:mayurbendale2006@gmail.com',
    icon: Mail,
    hoverColor: '#10b981',
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: 'relative', zIndex: 1, marginTop: '0' }}>
      {/* Gradient top border */}
      <div className="footer-gradient-line" />

      <div className="section-container" style={{ paddingBottom: '2.5rem' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          textAlign: 'center',
        }}>
          {/* Logo / Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              padding: '0.4rem',
              borderRadius: '50%',
              background: 'rgba(59,130,246,0.12)',
              display: 'flex',
            }}>
              <Code2 size={18} color="#3b82f6" />
            </div>
            <span style={{
              fontWeight: 800,
              fontSize: '1.1rem',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Mayur Bendale
            </span>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: '28rem' }}>
            MERN Stack Developer · Third-Year CS Student · PCCOE&R, Pune
          </p>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            {SOCIALS.map(({ label, href, icon: Icon, hoverColor }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                title={label}
                style={{
                  padding: '0.6rem',
                  borderRadius: '50%',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.25s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = hoverColor + '66';
                  e.currentTarget.style.color = hoverColor;
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = `0 6px 20px ${hoverColor}33`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
          }}>
            © {year} Mayur Bendale. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
