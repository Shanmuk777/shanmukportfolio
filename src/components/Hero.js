import React, { useState, useEffect } from 'react';

const TYPED_STRINGS = [
  'AI & ML Engineer',
  'Deep Learning Developer',
  'Azure AI Certified',
  'Full Stack Builder',
  'Python Developer',
  'Machine Learning Innovator',
];

/**
 * Hero section:
 * - Typing effect cycling through role titles
 * - Glitch effect on name
 * - Animated 3D-look orb with spinning rings
 * - Floating credential badges
 * - Scroll indicator
 */
export default function Hero() {
  const [typed, setTyped] = useState('');
  const [strIdx, setStrIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPED_STRINGS[strIdx];
    const speed = deleting ? 40 : charIdx === current.length ? 1800 : 80;

    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setTyped(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setTyped(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setStrIdx(i => (i + 1) % TYPED_STRINGS.length);
      }
    }, speed);

    return () => clearTimeout(t);
  }, [typed, strIdx, charIdx, deleting]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero">
      <div className="container">
        <div className="hero-inner">

          {/* Left: Text content */}
          <div className="hero-content">
            <div className="hero-tag">
              <span className="dot" />
              Available for opportunities
            </div>

            <h1 className="hero-name">
              <span className="glitch-wrap" data-text="Shanmuk">Shanmuk</span>
              <br />
              <span className="glitch-wrap" data-text="Medapati">Medapati</span>
            </h1>

            <div className="hero-role">
              <span className="typed-text">{typed}</span>
              <span className="cursor-blink" />
            </div>

            <p className="hero-bio">
              Innovative AI & ML specialist blending analytical depth with creative problem-solving.
              Specializing in intelligent systems, deep learning, and real-world automation — 
              building solutions that turn data into impact.
            </p>

            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollTo('projects')}>
                🚀 View Projects
              </button>
              <button className="btn-outline" onClick={() => scrollTo('contact')}>
                ✉ Get in Touch
              </button>
              <a
                className="btn-outline"
                href="/Shanmuk_Resume.pdf"
                download="Shanmuk_Medapati_Resume.pdf"
                style={{ textDecoration: 'none' }}
              >
                ↓ Download CV
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">3+</div>
                <div className="hero-stat-label">Projects</div>
              </div>
              <div>
                <div className="hero-stat-num">2</div>
                <div className="hero-stat-label">Azure Certs</div>
              </div>
              <div>
                <div className="hero-stat-num">1</div>
                <div className="hero-stat-label">Publication</div>
              </div>
              <div>
                <div className="hero-stat-num">9.15</div>
                <div className="hero-stat-label">B.Tech GPA</div>
              </div>
            </div>
          </div>

          {/* Right: Visual orb */}
          <div className="hero-visual">
            <div className="hero-orb">
              <div className="hero-orb-inner">
                <div className="orb-center-text">
                  <div className="highlight">Python</div>
                  <div>TensorFlow</div>
                  <div className="highlight">scikit-learn</div>
                  <div>Django</div>
                  <div className="highlight">Azure AI</div>
                  <div>OpenCV</div>
                </div>
              </div>
              <div className="orb-ring orb-ring-1" />
              <div className="orb-ring orb-ring-2" />
              <div className="orb-ring orb-ring-3" />
            </div>

            {/* Floating credential badges */}
            <div className="hero-badges">
              <div className="hero-badge hero-badge-1">
                <span className="badge-icon">🏅</span>
                Azure AI Engineer
              </div>
              <div className="hero-badge hero-badge-2">
                <span className="badge-icon">📄</span>
                Published Research
              </div>
              <div className="hero-badge hero-badge-3">
                <span className="badge-icon">🤖</span>
                ML Specialist
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
