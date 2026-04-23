import React, { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

function FadeIn({ children, direction = 'up', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const startTransform =
    direction === 'left' ? 'translateX(-40px)' :
    direction === 'right' ? 'translateX(40px)' :
    'translateY(30px)';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0,0)' : startTransform,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const titleRef = useReveal();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">Contact</div>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="section-subtitle">
            Open to collaborations, opportunities, and interesting AI conversations.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Left: Info */}
          <FadeIn direction="left">
            <div className="contact-info-item">
              <div className="contact-icon">✉️</div>
              <div>
                <div className="contact-info-label">Email</div>
                <a href="mailto:medapatishanmuk@gmail.com" className="contact-info-value">
                  medapatishanmuk@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">📱</div>
              <div>
                <div className="contact-info-label">Phone</div>
                <a href="tel:+918565837777" className="contact-info-value">+91 85658 37777</a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <div>
                <div className="contact-info-label">Location</div>
                <div className="contact-info-value">Narasaraopet, Andhra Pradesh, India</div>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">🎓</div>
              <div>
                <div className="contact-info-label">Currently</div>
                <div className="contact-info-value">M.Tech @ Amrita Vishwa Vidyapeetham</div>
              </div>
            </div>

            <div className="social-links" style={{ marginTop: 32 }}>
              <a className="social-link" href="https://github.com/Shanmuk777" target="_blank" rel="noreferrer" title="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a className="social-link" href="https://linkedin.com/in/shanmukmedapati" target="_blank" rel="noreferrer" title="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a className="social-link" href="mailto:medapatishanmuk@gmail.com" title="Email">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>

            {/* Resume Download Button */}
            <a
              href="/Shanmuk_Resume.pdf"
              download="Shanmuk_Medapati_Resume.pdf"
              className="btn-primary"
              style={{ marginTop: 20, textDecoration: 'none', display: 'inline-flex', width: 'fit-content' }}
            >
              ↓ Download Resume
            </a>

            {/* Status card */}
            <div style={{
              marginTop: 28, padding: '18px 20px',
              background: 'rgba(0,255,204,0.05)',
              border: '1px solid rgba(0,255,204,0.15)',
              borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent-teal)', flexShrink: 0, animation: 'pulse 2s infinite' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-teal)', marginBottom: 2 }}>
                  Currently available
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Open to AI/ML roles, internships, and research collaborations
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right: Contact form */}
          <FadeIn direction="right" delay={150}>
            {sent ? (
              <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>🚀</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: 8 }}>
                  Message Sent!
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Thanks for reaching out. I'll get back to you soon.
                </div>
                <button onClick={() => setSent(false)} className="btn-outline" style={{ marginTop: 24 }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div className="glass-card" style={{ padding: 32 }}>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input className="form-input" type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input className="form-input" type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" type="text" name="subject" placeholder="What's this about?" value={form.subject} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" name="message" placeholder="Your message here..." value={form.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn-primary form-submit">
                    ✉ Send Message
                  </button>
                </form>
              </div>
            )}
          </FadeIn>
        </div>
      </div>

      <footer>
        <p> © 2026 Designed &amp; Built by <span>Shanmukeswara Reddy Medapati</span>. All Rights Reserved.</p>
      </footer>
    </section>
  );
}
