import React, { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const PROJECTS = [
  {
    number: '01',
    icon: '🏥',
    title: 'AI Telemedicine Framework',
    subtitle: 'Intelligent symptom analysis for rural healthcare',
    desc: 'Developed an AI-based telemedicine system for symptom-driven disease prediction using Random Forest algorithms across multiple medical datasets. Features a Flask REST API with real-time predictive insights, feature mapping, label encoding, and severity-based decision support. Deployed via Joblib with CORS-secured communication.',
    tech: ['Python', 'Random Forest', 'Flask', 'scikit-learn', 'Joblib', 'REST API', 'CORS'],
    period: 'Jan 2026 – Apr 2026',
    featured: true,
    links: { github: '#', demo: '#' },
  },
  {
    number: '02',
    icon: '🎵',
    title: 'Music Recommendation by Mood',
    subtitle: 'Published research — Edward Elgar Publishing',
    desc: 'ML-powered music recommendation engine that maps mood profiles to music attributes, delivering personalized playlists tailored to individual emotional contexts. Research recognized through publication in a book chapter by Edward Elgar Publishing (2025). Innovations in mood-feature correlation algorithms.',
    tech: ['Python', 'ML Algorithms', 'Pandas', 'NumPy', 'Feature Engineering', 'Seaborn'],
    period: '2023 – 2024',
    featured: true,
    links: {
      publication: 'https://www.e-elgar.com/shop/gbp/research-handbook-on-information-systems-and-society-9781035318131.html',
    },
  },
  {
    number: '03',
    icon: '💡',
    title: 'IoT Smart Street Lighting',
    subtitle: 'Intelligent control system for smart cities',
    desc: 'Engineered an intelligent IoT-based street lighting control system that optimizes energy efficiency and lighting accuracy through data-driven automation. Advances smart city infrastructure by integrating sensor networks, real-time decision-making, and adaptive lighting algorithms.',
    tech: ['IoT', 'Automation', 'Sensor Networks', 'Python', 'Data Analysis', 'Smart Systems'],
    period: '2022 – 2023',
    featured: false,
    links: { github: '#' },
  },
];

function ProjectCard({ p, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card project-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${index * 100}ms`,
      }}
    >
      {p.featured && <div className="project-featured-badge">Featured</div>}
      <div className="project-number">{p.number} / 0{PROJECTS.length}</div>
      <div className="project-icon">{p.icon}</div>
      <div className="project-title">{p.title}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)', marginBottom: 12, letterSpacing: '0.05em' }}>
        {p.subtitle}
      </div>
      <p className="project-desc">{p.desc}</p>
      <div className="project-tech">
        {p.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 16 }}>
        {p.period}
      </div>
      <div className="project-links">
        {p.links.github && <a className="project-link" href={p.links.github} target="_blank" rel="noreferrer">⌥ GitHub</a>}
        {p.links.demo && <a className="project-link" href={p.links.demo} target="_blank" rel="noreferrer">↗ Live Demo</a>}
        {p.links.publication && <a className="project-link" href={p.links.publication} target="_blank" rel="noreferrer">📖 Publication</a>}
      </div>
    </div>
  );
}

export default function Projects() {
  const titleRef = useReveal();

  return (
    <section id="projects">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">Projects</div>
          <h2 className="section-title">Featured <span>Work</span></h2>
          <p className="section-subtitle">
            Real-world AI systems built with purpose — from healthcare intelligence to published research.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.number} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
