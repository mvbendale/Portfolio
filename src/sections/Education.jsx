/**
 * Education.jsx — Education timeline + Achievements section
 * Shows academic history and professional certifications.
 */
import { GraduationCap, Award, BookOpen, Star, CheckCircle } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const EDUCATION = [
  {
    id: 'engineering',
    icon: GraduationCap,
    color: '#3b82f6',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science & Engineering',
    institution: 'Pimpri Chinchwad College of Engineering and Research (PCCOE&R)',
    affiliation: 'Savitribai Phule Pune University (SPPU)',
    period: '2023 – Present',
    status: 'Ongoing',
    result: 'TE Sem VI',
    resultColor: '#60a5fa',
    details: ['Third Year (TE) — Semester VI', 'Division: —', 'Strong academic record'],
    courses: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'Software Engineering', 'Machine Learning'],
  },
  {
    id: 'class12',
    icon: BookOpen,
    color: '#8b5cf6',
    degree: 'Higher Secondary Certificate (HSC)',
    field: 'Science (PCM with Electronics)',
    institution: 'Maharashtra State Board',
    affiliation: '',
    period: '2021 – 2023',
    status: 'Completed',
    result: '80.17%',
    resultColor: '#a78bfa',
    details: ['State Board | Maharashtra', 'PCM with Computer Science'],
    courses: [],
  },
  {
    id: 'class10',
    icon: Star,
    color: '#10b981',
    degree: 'Secondary School Certificate (SSC)',
    field: 'Maharashtra State Board',
    institution: 'Maharashtra State Board',
    affiliation: '',
    period: '2020 – 2021',
    status: 'Completed',
    result: '81%',
    resultColor: '#34d399',
    details: ['State Board | Maharashtra'],
    courses: [],
  },
];

const ACHIEVEMENTS = [
  {
    id: 'udemy-python',
    icon: '🏆',
    title: 'Python Zero to Hero',
    issuer: 'Udemy · 2023',
    year: '2023',
    description:
      'Completed a comprehensive Python certification covering fundamentals, OOP, file handling, web scraping, and data analysis using NumPy and Pandas.',
    color: '#f59e0b',
    tags: ['Python', 'OOP', 'Web Scraping'],
  },
  {
    id: 'aws-cloud-foundations',
    icon: '☁️',
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services · 2026',
    year: '2026',
    description:
      'Completed AWS Academy Cloud Foundations certification covering core cloud services like EC2, S3, VPC, IAM, pricing models, and cloud architecture fundamentals with hands-on experience.',
    color: '#f59e0b',
    tags: ['AWS', 'EC2', 'S3', 'VPC', 'IAM', 'Cloud Computing'],
  },
  {
    id: 'ach-2',
    icon: '🎓',
    title: 'Academic Excellence',
    issuer: 'PCCOE&R, Pune',
    year: 'Ongoing',
    description:
      'Maintaining a strong academic record with consistent performance across all semesters, demonstrating deep foundational knowledge in core CS subjects.',
    color: '#10b981',
    tags: ['Academics', 'Core CS', 'High Performer'],
  },
];

const EducationCard = ({ item, isLast }) => {
  const { icon: Icon, color, degree, field, institution, affiliation, period, status, result, resultColor, courses } = item;

  return (
    <div style={{ display: 'flex', gap: '1.25rem', position: 'relative' }}>
      {/* Timeline line + dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: '2.75rem', height: '2.75rem',
          borderRadius: '50%',
          background: color + '18',
          border: `2px solid ${color}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          zIndex: 1,
          transition: 'all 0.3s ease',
          boxShadow: `0 0 0 4px ${color}11`,
        }}>
          <Icon size={16} color={color} />
        </div>
        {!isLast && (
          <div style={{
            width: '2px',
            flex: 1,
            background: `linear-gradient(to bottom, ${color}44, transparent)`,
            marginTop: '0.5rem',
            minHeight: '2rem',
          }} />
        )}
      </div>

      {/* Card */}
      <div
        className="card"
        style={{ flex: 1, padding: '1.5rem', marginBottom: isLast ? 0 : '1.5rem' }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = color + '44';
          e.currentTarget.style.boxShadow = `0 8px 30px ${color}18`;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div>
            <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.05rem', lineHeight: 1.3 }}>
              {degree}
            </h3>
            <p style={{ color: color, fontWeight: 600, fontSize: '0.875rem', marginTop: '0.15rem' }}>
              {field}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              background: resultColor + '18',
              border: `1px solid ${resultColor}44`,
              color: resultColor,
              fontSize: '0.82rem',
              fontWeight: 700,
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              {result}
            </span>
          </div>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          {institution}
        </p>
        {affiliation && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            {affiliation}
          </p>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: courses.length ? '0.875rem' : 0 }}>
          <span style={{
            padding: '0.2rem 0.65rem', borderRadius: '9999px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
          }}>
            {period}
          </span>
          <span style={{
            padding: '0.2rem 0.65rem', borderRadius: '9999px',
            background: status === 'Ongoing' ? 'rgba(16,185,129,0.1)' : 'rgba(100,116,139,0.1)',
            border: `1px solid ${status === 'Ongoing' ? 'rgba(16,185,129,0.3)' : 'rgba(100,116,139,0.3)'}`,
            color: status === 'Ongoing' ? '#34d399' : 'var(--text-muted)',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}>
            {status === 'Ongoing' ? '● Ongoing' : '✓ Completed'}
          </span>
        </div>

        {courses.length > 0 && (
          <div style={{ marginTop: '0.875rem', paddingTop: '0.875rem', borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Key Coursework
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {courses.map(c => (
                <span key={c} className="tech-tag" style={{ fontSize: '0.73rem', padding: '0.18rem 0.55rem' }}>{c}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Education = () => {
  const headerRef = useScrollReveal(0.2);
  const eduRef = useScrollReveal(0.1);
  const achieveRef = useScrollReveal(0.1);

  return (
    <section
      id="education"
      aria-label="Education and Achievements"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orb */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '30%', right: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <Award size={13} color="var(--accent-blue)" />
            Milestones
          </div>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
          }}>
            <span className="gradient-text-white">Education &amp; Achievements</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
        }}>
          {/* Education Timeline */}
          <div ref={eduRef} className="reveal">
            <h3 style={{
              fontSize: '1.1rem', fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '2rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <GraduationCap size={20} color="#3b82f6" /> Academic Journey
            </h3>
            {EDUCATION.map((item, i) => (
              <EducationCard key={item.id} item={item} isLast={i === EDUCATION.length - 1} />
            ))}
          </div>

          {/* Achievements */}
          <div ref={achieveRef} className="reveal">
            <h3 style={{
              fontSize: '1.1rem', fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '2rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <Award size={20} color="#f59e0b" /> Achievements &amp; Certifications
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {ACHIEVEMENTS.map(({ id, icon, title, issuer, year, description, color, tags }) => (
                <div
                  key={id}
                  className="card"
                  style={{
                    padding: '1.5rem',
                    opacity: 1,
                    borderStyle: 'solid',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = color + '44';
                    e.currentTarget.style.boxShadow = `0 8px 30px ${color}18`;
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.75rem', lineHeight: 1 }}>{icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                        <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                          {title}
                        </h4>
                        {year && (
                          <span style={{
                            fontSize: '0.73rem', color: color, fontWeight: 600,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '9999px',
                            background: color + '18',
                            border: `1px solid ${color}33`,
                          }}>
                            {year}
                          </span>
                        )}
                      </div>
                      {issuer && (
                        <p style={{ fontSize: '0.78rem', color: color, fontWeight: 600, marginBottom: '0.5rem' }}>
                          {issuer}
                        </p>
                      )}
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: tags.length ? '0.75rem' : 0 }}>
                        {description}
                      </p>
                      {tags.length > 0 && (
                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                          {tags.map(t => (
                            <span key={t} className="tech-tag" style={{ fontSize: '0.72rem', padding: '0.18rem 0.55rem' }}>{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
