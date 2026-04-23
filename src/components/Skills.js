import React, { useEffect, useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

const SKILL_CATEGORIES = [
  {
    icon: '🧠',
    title: 'Machine Learning & AI',
    skills: [
      { name: 'scikit-learn', pct: 92 },
      { name: 'TensorFlow / Keras', pct: 88 },
      { name: 'Deep Learning', pct: 85 },
      { name: 'OpenCV (cv2)', pct: 80 },
    ],
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', pct: 95 },
      { name: 'C++', pct: 72 },
      { name: 'R Programming', pct: 68 },
      { name: 'HTML / CSS', pct: 82 },
    ],
  },
  {
    icon: '📊',
    title: 'Data & Visualization',
    skills: [
      { name: 'Pandas & NumPy', pct: 93 },
      { name: 'Matplotlib / Seaborn', pct: 87 },
      { name: 'Power BI', pct: 74 },
      { name: 'MySQL / PostgreSQL', pct: 80 },
    ],
  },
  {
    icon: '🌐',
    title: 'Web Development',
    skills: [
      { name: 'Django', pct: 85 },
      { name: 'Flask', pct: 82 },
      { name: 'RESTful APIs', pct: 88 },
      { name: 'JavaScript', pct: 72 },
    ],
  },
  {
    icon: '☁️',
    title: 'Cloud & Tools',
    skills: [
      { name: 'Microsoft Azure AI', pct: 88 },
      { name: 'Joblib / Model Deploy', pct: 80 },
      { name: 'Git & Version Control', pct: 82 },
      { name: 'MS Office / Power BI', pct: 76 },
    ],
  },
  {
    icon: '🔧',
    title: 'Core Concepts',
    tags: [
      'OOP', 'DSA', 'DBMS',
      'CORS', 'Feature Engineering',
      'Label Encoding', 'IoT', 'Smart Systems',
      'REST Architecture', 'Model Deployment',
    ],
  },
];

/**
 * Single skill bar — width animated via inline style when visible
 */
function SkillBar({ name, pct, visible, delay = 0 }) {
  return (
    <div className="skill-item">
      <div className="skill-item-header">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{
            width: visible ? `${pct}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

/**
 * Card wrapper that observes itself and triggers bar animations once visible
 */
function SkillCard({ cat, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = React.useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card skill-category-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 80}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${index * 80}ms`,
      }}
    >
      <div className="skill-category-icon">{cat.icon}</div>
      <div className="skill-category-title">{cat.title}</div>
      {cat.skills
        ? cat.skills.map((s, si) => (
            <SkillBar key={s.name} name={s.name} pct={s.pct} visible={visible} delay={si * 130} />
          ))
        : (
          <div className="skill-tags">
            {cat.tags.map(tag => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        )}
    </div>
  );
}

export default function Skills() {
  const titleRef = useReveal();

  return (
    <section id="skills">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">Skills</div>
          <h2 className="section-title">Technical <span>Expertise</span></h2>
          <p className="section-subtitle">
            A comprehensive toolkit spanning ML research, cloud AI, and full-stack engineering.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <SkillCard key={cat.title} cat={cat} index={ci} />
          ))}
        </div>
      </div>
    </section>
  );
}
