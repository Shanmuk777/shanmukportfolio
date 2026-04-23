import React, { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const CERTS = [
  {
    logo: '🔷',
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    issuer: 'Microsoft',
    date: 'March 2024',
    level: 'Associate Level',
    color: '#0078d4',
  },
  {
    logo: '🔹',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    date: 'January 2024',
    level: 'Fundamentals Level',
    color: '#0078d4',
  },
  {
    logo: '🟧',
    title: 'Machine Learning with Python',
    issuer: 'freeCodeCamp',
    date: 'April 2023',
    level: 'Certification',
    color: '#f16529',
  },
];

function CertCard({ cert, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card cert-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${index * 100}ms`,
      }}
    >
      <div className="cert-logo" style={{ background: `linear-gradient(135deg, ${cert.color}cc, ${cert.color}88)` }}>
        {cert.logo}
      </div>
      <div className="cert-title">{cert.title}</div>
      <div className="cert-issuer">{cert.issuer}</div>
      <div className="cert-date">{cert.date}</div>
      <div className="cert-badge">✓ {cert.level}</div>
    </div>
  );
}

export default function Certifications() {
  const titleRef = useReveal();
  const pubRef = useRef(null);
  const [pubVisible, setPubVisible] = useState(false);

  useEffect(() => {
    const el = pubRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setPubVisible(true); observer.unobserve(el); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">Certifications</div>
          <h2 className="section-title">Credentials &amp; <span>Recognition</span></h2>
          <p className="section-subtitle">
            Industry-recognized certifications validating expertise in AI and cloud technologies.
          </p>
        </div>

        <div className="certs-grid">
          {CERTS.map((cert, i) => <CertCard key={cert.title} cert={cert} index={i} />)}
        </div>

        {/* Publication highlight */}
        <div ref={pubRef} style={{ marginTop: 48, opacity: pubVisible ? 1 : 0, transform: pubVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1)' }}>
          <div className="glass-card" style={{ padding: '32px', background: 'rgba(0,200,255,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
              <div style={{
                width: 56, height: 56, flexShrink: 0,
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-teal))',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.6rem', color: '#050a0f'
              }}>📖</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-teal)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Published Research · Edward Elgar Publishing · July 2025
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                  "Recommendation System for Music Depending on Mood"
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
                  Published in <em>Research Handbook on Information Systems and Society</em>, pp. 424–438.
                  DOI: 10.4337/9781035318148.00031
                </p>
                <a href="https://www.e-elgar.com/shop/gbp/research-handbook-on-information-systems-and-society-9781035318131.html" target="_blank" rel="noreferrer" className="project-link" style={{ fontSize: '0.78rem' }}>
                  ↗ View Publication
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
