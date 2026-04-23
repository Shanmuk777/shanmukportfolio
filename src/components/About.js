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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const startTransform = direction === 'left' ? 'translateX(-40px)' : direction === 'right' ? 'translateX(40px)' : 'translateY(30px)';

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

export default function About() {
  const titleRef = useReveal();

  return (
    <section id="about">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">Crafting Intelligence,<br /><span>One Model at a Time</span></h2>
          <p className="section-subtitle">
            A passionate AI engineer at the intersection of research and real-world impact.
          </p>
        </div>

        <div className="about-grid">
          {/* Left: Bio */}
          <FadeIn direction="left">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16, fontSize: '1rem' }}>
              I'm <strong style={{ color: 'var(--text-primary)' }}>Shanmukeswara Reddy Medapati</strong>, an AI & ML engineer currently
              pursuing my M.Tech in Computer Science at Amrita Vishwa Vidyapeetham. I graduated
              with a 9.15/10 GPA in B.Tech CSE from Jain University.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16, fontSize: '1rem' }}>
              My expertise spans machine learning, deep learning, and full-stack development.
              I've built production AI systems — from telemedicine platforms powered by Random Forest
              to mood-based music recommendation systems with published research.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 32, fontSize: '1rem' }}>
              I hold dual Microsoft Azure AI certifications and am passionate about translating
              cutting-edge ML research into real-world applications that make a difference.
            </p>

            <div className="about-highlights">
              {[
                { icon: '🧠', title: 'Deep Learning', desc: 'TensorFlow · Keras · scikit-learn' },
                { icon: '☁️', title: 'Azure AI Certified', desc: 'Engineer + Fundamentals' },
                { icon: '📚', title: 'Published Research', desc: 'Edward Elgar Publishing 2025' },
                { icon: '🌐', title: 'Full Stack', desc: 'Django · Flask · REST APIs' },
              ].map((h, i) => (
                <div key={h.title} className="about-highlight-item" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="about-highlight-icon">{h.icon}</div>
                  <div className="about-highlight-title">{h.title}</div>
                  <div className="about-highlight-desc">{h.desc}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right: Code block */}
          <FadeIn direction="right" delay={150}>
            <div className="about-code-block">
              <div className="code-dots">
                <span className="d1" /><span className="d2" /><span className="d3" />
              </div>
              <div><span className="code-key">const </span><span className="code-fn">shanmuk</span><span style={{ color: 'var(--text-secondary)' }}> = {'{'}</span></div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">name</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-str">"Shanmukeswara Reddy"</span>,</div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">role</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-str">"AI & ML Engineer"</span>,</div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">education</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-str">"M.Tech CSE @ Amrita"</span>,</div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">gpa</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-num">9.153</span>,</div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">certifications</span><span style={{ color: 'var(--text-secondary)' }}>: [</span></div>
              <div style={{ paddingLeft: 40 }}><span className="code-str">"Azure AI Engineer Associate"</span>,</div>
              <div style={{ paddingLeft: 40 }}><span className="code-str">"Azure AI Fundamentals"</span></div>
              <div style={{ paddingLeft: 20 }}><span style={{ color: 'var(--text-secondary)' }}>],</span></div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">passion</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-str">"Building AI that matters"</span>,</div>
              <div style={{ paddingLeft: 20 }}><span className="code-key">status</span><span style={{ color: 'var(--text-secondary)' }}>: </span><span className="code-str" style={{ color: 'var(--accent-teal)' }}>"Open to opportunities ✓"</span></div>
              <div><span style={{ color: 'var(--text-secondary)' }}>{'}'}</span></div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
