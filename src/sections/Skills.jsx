/**
 * Skills.jsx — Proof-based skills, not percentage theater.
 * Self-rated bars removed. Skills shown as grouped badges
 * with real project proof labels instead of arbitrary percentages.
 */
import { Code2, Globe, Wrench, Cpu } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import useStaggerReveal from '../hooks/useStaggerReveal';

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    icon: Code2,
    color: '#5B8CFF',
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', proof: 'Smart Farmer Marketplace frontend & backend' },
      { name: 'Python', proof: 'AI Chat Assistant — NLTK, scikit-learn' },
      { name: 'Java', proof: 'Student Management System — Swing, JDBC' },
      { name: 'C / C++', proof: 'DSA coursework at PCCOE&R' },
    ],
  },
  {
    id: 'web',
    icon: Globe,
    color: '#7C5CFF',
    title: 'Web Development',
    skills: [
      { name: 'React.js', proof: 'Smart Farmer Marketplace UI — hooks, routing' },
      { name: 'Node.js', proof: 'REST API server for Farmer Marketplace' },
      { name: 'Express.js', proof: 'RESTful routes, middleware, error handling' },
      { name: 'MongoDB', proof: 'Farmer Marketplace data layer — Mongoose ODM' },
    ],
  },
  {
    id: 'tools',
    icon: Wrench,
    color: '#10b981',
    title: 'Tools & Infrastructure',
    skills: [
      { name: 'Git / GitHub', proof: 'Version control across all 3 projects' },
      { name: 'MySQL', proof: 'Student Management System — schema design' },

    ],
  },
  {
    id: 'cs',
    icon: Cpu,
    color: '#f59e0b',
    title: 'Core CS Subjects',
    skills: [
      { name: 'Data Structures & Algorithms', proof: 'PCCOE&R curriculum — strong academic performance' },
      { name: 'DBMS', proof: 'MySQL schema design in Student Mgmt System' },
      { name: 'Operating Systems', proof: 'OS coursework — scheduling, memory mgmt' },
      { name: 'OOP Principles', proof: 'Applied in Java Swing project (MVC)' },
    ],
  },
];

const SkillCard = ({ category }) => {
  const { icon: Icon, color, title, skills } = category;

  return (
    <div
      className="card"
      style={{ padding: '1.5rem' }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = color + '44';
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = `0 12px 36px ${color}18`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
        <div style={{
          width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem',
          background: color + '18',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <Icon size={18} color={color} />
        </div>
        <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.2 }}>
          {title}
        </h3>
      </div>

      {/* Skills as badges with proof tooltip */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {skills.map(({ name, proof }) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)',
            }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: color, flexShrink: 0,
                boxShadow: `0 0 6px ${color}88`,
              }} />
              {name}
            </span>
            <div style={{ display: 'flex', paddingLeft: '0.9rem', marginTop: '0.15rem' }}>
              <span style={{
                fontSize: '0.7rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '0.35rem',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                lineHeight: 1.3,
              }}>
                <strong style={{ color: color, fontWeight: 600, opacity: 0.9 }}>Used in:</strong> {proof}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const headerRef = useScrollReveal(0.2);
  const gridRef = useStaggerReveal(0.08, 110);
  const badgesRef = useScrollReveal(0.1);

  const allBadges = SKILL_CATEGORIES.flatMap(c => c.skills.map(s => s.name));

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '10%', left: '-5%',
        width: '450px', height: '450px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(91,140,255,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <Cpu size={13} color="var(--accent-blue)" />
            Technical Stack
          </div>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.875rem',
          }}>
            <span className="gradient-text-white">Skills &amp; Expertise</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)', maxWidth: '480px',
            margin: '0 auto', lineHeight: 1.7, fontSize: '0.975rem',
          }}>
            My technical toolkit, developed through hands-on project experience and core computer science coursework.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          {SKILL_CATEGORIES.map(cat => (
            <SkillCard key={cat.id} category={cat} />
          ))}
        </div>

        {/* Badge cloud */}
        <div ref={badgesRef} className="reveal" style={{ textAlign: 'center' }}>
          <p style={{
            color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
          }}>
            Tech Stack Summary
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
            {allBadges.map(tech => (
              <span key={tech} className="tech-tag" style={{ fontSize: '0.78rem' }}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
