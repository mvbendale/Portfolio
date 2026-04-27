/**
 * Contact.jsx — Honest contact section
 * No fake "this form is a demo" disclaimer.
 * Form submits via mailto: fallback (opens email client) — real, not simulated.
 * Two-column name/email stacks properly on mobile via CSS class.
 */
import { useState } from 'react';
import { Mail, Linkedin, Github, CheckCircle, AlertCircle, MessageCircle, ArrowRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const CONTACT_INFO = [
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    display: 'mayurbendale2006@gmail.com',
    href: 'mailto:mayurbendale2006@gmail.com',
    color: '#5B8CFF',
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    display: 'linkedin.com/in/mayurbendale',
    href: 'https://linkedin.com/in/mayurbendale',
    color: '#0ea5e9',
  },
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    display: 'github.com/mayurbendale12',
    href: 'https://github.com/mayurbendale12',
    color: '#7C5CFF',
  },
];

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form,   setForm]   = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent,   setSent]   = useState(false);

  const headerRef = useScrollReveal(0.2);
  const infoRef   = useScrollReveal(0.15);
  const formRef   = useScrollReveal(0.15);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                              e.email   = 'Enter a valid email address.';
    if (!form.message.trim()) e.message = 'Message cannot be empty.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  /**
   * Opens the user's email client with pre-filled fields.
   * This is honest — no simulated "sending" with setTimeout.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`);
    const body    = encodeURIComponent(
      `Hi Mayur,\n\n${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}`
    );
    window.location.href = `mailto:mayurbendale2006@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(INITIAL_FORM);
    setTimeout(() => setSent(false), 8000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Mayur"
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orbs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '20%', left: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(91,140,255,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '20%', right: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,92,255,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <MessageCircle size={13} color="var(--accent-blue)" />
            Get In Touch
          </div>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            <span className="gradient-text-white">Let's Connect</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)', maxWidth: '480px',
            margin: '0 auto', lineHeight: 1.7, fontSize: '1rem',
          }}>
            Have a question or want to collaborate? Reach out directly — I respond within 24 hours.
          </p>
        </div>

        {/* Two-column: info + form */}
        <div className="contact-layout">

          {/* ── Left: Contact Info ─────────────────────────── */}
          <div ref={infoRef} className="reveal">
            <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem', marginBottom: '1.25rem' }}>
              Direct Contact
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '1.75rem' }}>
              {CONTACT_INFO.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.id}
                    href={info.href}
                    target={info.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    aria-label={`Contact via ${info.label}: ${info.display}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      padding: '1.25rem',
                      borderRadius: '1rem',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      textDecoration: 'none',
                      transition: 'all 0.25s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = info.color + '55';
                      e.currentTarget.style.background = 'var(--bg-card-hover)';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = `0 8px 24px ${info.color}22`;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.background = 'var(--bg-card)';
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem',
                      background: info.color + '18',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Icon size={20} color={info.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
                        {info.label}
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '1rem' }}>
                        {info.display}
                      </div>
                    </div>
                    <ArrowRight size={14} color="var(--text-muted)" style={{ marginLeft: 'auto', flexShrink: 0 }} />
                  </a>
                );
              })}
            </div>


          </div>

          {/* ── Right: Form ─────────────────────────────────── */}
          <div ref={formRef} className="reveal">
            <div className="glass-strong" style={{ borderRadius: '1.25rem', padding: '1.75rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: 'linear-gradient(90deg, #5B8CFF, #7C5CFF)',
              }} />

              <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem', marginBottom: '1.25rem' }}>
                Send a Message
              </h3>

              {sent && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.875rem 1rem', borderRadius: '0.75rem',
                  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                  marginBottom: '1.25rem',
                }}>
                  <CheckCircle size={16} color="#34d399" style={{ flexShrink: 0 }} />
                  <p style={{ color: '#34d399', fontSize: '0.875rem' }}>
                    Your email client should have opened. Talk soon!
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Name + Email */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
                  <div>
                    <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Full Name *</label>
                    <input
                      id="contact-name" name="name" type="text"
                      value={form.name} onChange={handleChange}
                      placeholder="Jane Smith" className="form-input"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" role="alert" className="form-error">
                        <AlertCircle size={12} /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Email Address *</label>
                    <input
                      id="contact-email" name="email" type="email"
                      value={form.email} onChange={handleChange}
                      placeholder="jane@company.com" className="form-input"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="form-error">
                        <AlertCircle size={12} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Subject *</label>
                  <input
                    id="contact-subject" name="subject" type="text"
                    value={form.subject} onChange={handleChange}
                    placeholder="Project Collaboration / Job Inquiry"
                    className="form-input"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Message *</label>
                  <textarea
                    id="contact-message" name="message"
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me about the role, project, or idea..."
                    rows={5} className="form-input"
                    style={{ resize: 'vertical', minHeight: '120px' }}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="form-error">
                      <AlertCircle size={12} /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem' }}
                >
                  <Mail size={16} />
                  Open Email Client
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-layout {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 3rem;
          align-items: flex-start;
        }
        .contact-name-email-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .form-label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
        }
        .form-error {
          color: #f87171;
          font-size: 0.75rem;
          margin-top: 0.3rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }
        @keyframes avail-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px #22c55e; }
          50% { opacity: 0.6; box-shadow: 0 0 14px #22c55e; }
        }
        @media (max-width: 768px) {
          .contact-name-email-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
