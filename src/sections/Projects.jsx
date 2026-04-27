/**
 * Projects.jsx — Featured project cards — enhanced version
 * - Individual stagger reveal (cards animate one by one)
 * - Richer thumbnail with mock UI screenshot visuals
 * - Scale + glow on hover
 * - "View Project" button with arrow animation
 * - Outer card glow border on hover
 */
import { useState } from 'react';
import { ExternalLink, Github, ArrowRight, Layers, ExternalLinkIcon, Code2 } from 'lucide-react';
import useScrollReveal   from '../hooks/useScrollReveal';
import useStaggerReveal  from '../hooks/useStaggerReveal';

/* ── Project Data ─────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    title: 'Gemini Clone',
    subtitle: 'React · Vite · Frontend UI Clone',
    description:
      "A polished frontend clone of Google Gemini's conversational interface. This project focuses on recreating the sophisticated AI chat experience using modern React components, modular CSS, and responsive design patterns.",
    highlights: [
      'Architected a modular component system for a dynamic sidebar and chat-driven main layout',
      'Implemented interactive UI behaviors, including a responsive collapsible sidebar and toggle states',
      'Engineered a clean, asset-driven interface that mimics the look and feel of modern AI platforms',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    color: '#5B8CFF',
    github: 'https://github.com/MayurBendale2006/gemini-ai-clone',
    demo:   null,
    image:  '/images/gemini-clone.png',
  },
  {
    id: 2,
    title: 'JobPortal',
    subtitle: 'MERN Stack · Full-Stack Recruitment Platform',
    description:
      'A full-stack job portal that connects job seekers with recruiters through a modern, responsive interface. Students can search and apply for jobs, manage profiles and resumes, while recruiters can manage companies, post openings, and review applicants from an admin dashboard.',
    highlights: [
      'Built secure JWT authentication with role-based access for students and recruiters',
      'Implemented recruiter workflows for company management, logo upload, and full job CRUD operations',
      'Developed job search, category browsing, filtering, one-click applications, and application status tracking',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'Tailwind CSS', 'JWT', 'Cloudinary'],
    color: '#2563eb',
    github: 'https://github.com/mayurbendale2006/jobportal-yt',
    demo:   null,
    image:  '/images/jobportal.png',
  },
  {
    id: 3,
    title: 'Fake News Detection System',
    subtitle: 'Python · FastAPI · React · Machine Learning',
    description:
      'A full-stack machine learning web app that analyzes news text and classifies it as real or fake using NLP preprocessing, TF-IDF vectorization, and Logistic Regression.',
    highlights: [
      'Built an NLP-based classification pipeline with scikit-learn and NLTK',
      'Served real-time predictions through a FastAPI backend using saved model artifacts',
      'Designed a React/Vite interface for article submission and confidence-based results',
      'Added an insufficient-data safeguard to avoid unreliable predictions on weak input',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'scikit-learn', 'NLTK'],
    color: '#2563eb',
    github: 'https://github.com/mvbendale/Fake-News-Detection-System',
    demo:   null,
    image:  '/images/fake-news-detection.png',
  },
];

/* ── Project Thumbnail (Actual Screenshot) ───────────────────── */
const ProjectThumbnail = ({ project }) => {
  const { color, title, image } = project;
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="project-thumb-area"
      style={{
        width: '100%',
        height: '14rem',
        backgroundColor: imgError ? 'var(--bg-secondary)' : color + '11',
        borderBottom: `1px solid ${color}33`,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {!imgError ? (
        <img 
          src={image} 
          alt={`${title} screenshot`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            display: 'block'
          }}
          onError={() => setImgError(true)}
        />
      ) : (
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${color}11, transparent)`,
        }}>
          <div style={{
            padding: '0.75rem',
            borderRadius: '50%',
            background: color + '18',
            marginBottom: '0.75rem',
          }}>
            <Code2 size={24} color={color} />
          </div>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>
            {title}
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '0.2rem' }}>
            Screenshot Pending
          </span>
        </div>
      )}
    </div>
  );
};

/* ── Project Card ─────────────────────────────────────────────── */
const ProjectCard = ({ project }) => {
  const { color } = project;

  return (
    <div
      id={`project-${project.id}`}
      className="project-card-enhanced"
      /* Individual opacity/transform set by useStaggerReveal */
    >
      {/* Glow border (appears on hover via CSS) */}
      <div className="project-card-glow" style={{ '--pc': color }} />

      {/* Inner card */}
      <div
        className="project-card-inner"
        style={{ borderRadius: '1.25rem', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Thumbnail */}
        <ProjectThumbnail project={project} />

        {/* Accent top bar */}
        <div style={{ height: '2px', background: `linear-gradient(90deg, ${color}, ${color}55)` }} />

        {/* Content */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
          {/* Title row */}
          <div style={{ marginBottom: '0.75rem' }}>
            <h3 style={{
              fontSize: '1.15rem', fontWeight: 700,
              color: 'var(--text-primary)', marginBottom: '0.2rem', lineHeight: 1.3,
            }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '0.75rem', color, fontWeight: 600, letterSpacing: '0.01em' }}>
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p style={{
            color: 'var(--text-secondary)', fontSize: '0.875rem',
            lineHeight: 1.7, marginBottom: '1rem',
          }}>
            {project.description}
          </p>

          {/* Highlights */}
          <ul style={{ marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {project.highlights.map((h, i) => (
              <li key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
                fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5,
              }}>
                <span style={{
                  width: '4px', height: '4px', borderRadius: '50%',
                  background: color, flexShrink: 0, marginTop: '0.45rem',
                  boxShadow: `0 0 6px ${color}`,
                }} />
                {h}
              </li>
            ))}
          </ul>

          {/* Tech badges */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '0.35rem',
            paddingBottom: '1.25rem', marginBottom: '1.25rem',
            borderBottom: '1px solid var(--border)',
            marginTop: 'auto',
          }}>
            {project.stack.map(tech => (
              <span
                key={tech}
                className="tech-tag"
                style={{ fontSize: '0.7rem', padding: '0.18rem 0.6rem' }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            {/* GitHub */}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub`}
              className="project-btn-ghost"
              style={{ '--pc': color }}
            >
              <Github size={14} />
              Code
            </a>

            {/* View Project — always shown, links to github if no demo */}
            <a
              href={project.demo || project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title}`}
              className="project-btn-primary"
              style={{ '--pc': color }}
            >
              View Project
              <ArrowRight size={14} className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Section ──────────────────────────────────────────────────── */
const Projects = () => {
  const headerRef = useScrollReveal(0.2);
  const gridRef   = useStaggerReveal(0.08, 130);  // stagger each card by 130ms
  const footerRef = useScrollReveal(0.2);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orbs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '15%', right: '-8%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
        filter: 'blur(70px)', pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '20%', left: '-8%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <Layers size={13} color="var(--accent-purple)" />
            My Work
          </div>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            <span className="gradient-text-white">Featured Projects</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)', maxWidth: '500px',
            margin: '0 auto', lineHeight: 1.7, fontSize: '1.05rem',
          }}>
            Real-world applications built with modern technologies, focused on user experience and clean architecture.
          </p>
        </div>

        {/* Card Grid — stagger reveal on each card */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {PROJECTS.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Footer CTA */}
        <div ref={footerRef} className="reveal" style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <a
            href="https://github.com/mayurbendale12"
            target="_blank"
            rel="noreferrer"
            id="view-all-projects"
            className="btn-secondary"
            style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}
          >
            <Github size={16} />
            View All Projects on GitHub
            <ExternalLinkIcon size={14} style={{ opacity: 0.6 }} />
          </a>
        </div>
      </div>

      {/* ── Project card scoped CSS ─────────────────────────── */}
      <style>{`
        /* Wrapper for glow border effect */
        .project-card-enhanced {
          position: relative;
          border-radius: 1.375rem;
          cursor: default;
        }

        /* Glow border pseudo-layer */
        .project-card-glow {
          position: absolute;
          inset: -1px;
          border-radius: 1.375rem;
          background: linear-gradient(135deg, var(--pc, #3b82f6), transparent, var(--pc, #3b82f6));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
          pointer-events: none;
        }

        .project-card-enhanced:hover .project-card-glow {
          opacity: 0.25;
        }

        /* Inner card */
        .project-card-inner {
          position: relative;
          z-index: 1;
          background: var(--bg-card);
          border: 1px solid var(--border);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
                      border-color 0.35s ease,
                      box-shadow 0.35s ease;
        }

        .project-card-enhanced:hover .project-card-inner {
          transform: translateY(-8px) scale(1.01);
          border-color: var(--border-hover);
          box-shadow:
            0 24px 60px rgba(0,0,0,0.35),
            0 8px 24px rgba(0,0,0,0.2);
        }

        /* Thumbnail area zoom on hover */
        .project-thumb-area {
          transition: transform 0.5s ease;
        }
        .project-card-enhanced:hover .project-thumb-area {
          transform: scale(1.03);
        }

        /* Ghost button */
        .project-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.82rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .project-btn-ghost:hover {
          border-color: var(--pc, #3b82f6);
          color: var(--pc, #3b82f6);
          background: color-mix(in srgb, var(--pc, #3b82f6) 10%, transparent);
          transform: translateY(-1px);
        }

        /* Primary CTA button */
        .project-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1.1rem;
          border-radius: 0.5rem;
          background: color-mix(in srgb, var(--pc, #3b82f6) 18%, transparent);
          border: 1px solid color-mix(in srgb, var(--pc, #3b82f6) 40%, transparent);
          color: var(--pc, #3b82f6);
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s ease;
          margin-left: auto;
        }
        .project-btn-primary:hover {
          background: color-mix(in srgb, var(--pc, #3b82f6) 28%, transparent);
          transform: translateY(-1px);
          box-shadow: 0 4px 16px color-mix(in srgb, var(--pc, #3b82f6) 30%, transparent);
        }
        .project-btn-primary .btn-arrow {
          transition: transform 0.25s ease;
        }
        .project-btn-primary:hover .btn-arrow {
          transform: translateX(4px);
        }

        /* Mobile: single column */
        @media (max-width: 640px) {
          .project-card-enhanced:hover .project-card-inner {
            transform: translateY(-4px) scale(1.005);
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
