import React, { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

/** Animates in when scrolled into view */
function FadeCard({ children, delay = 0, direction = 'up' }) {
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
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Experience() {
  const titleRef = useReveal();

  return (
    <section id="experience">
      <div className="container">
        <div ref={titleRef} className="reveal">
          <div className="section-tag">Journey</div>
          <h2 className="section-title">Experience &amp; <span>Education</span></h2>
          <p className="section-subtitle">
            A track record of learning, building, and growing in AI-driven environments.
          </p>
        </div>

        <div className="exp-edu-grid">
          {/* Work Experience */}
          <div>
            <FadeCard direction="left">
              <div className="exp-edu-section-title">💼 Work Experience</div>
            </FadeCard>
            <div className="timeline">
              <FadeCard delay={100} direction="left">
                <div className="glass-card timeline-item">
                  <div className="timeline-date">Feb 2024 – Aug 2024</div>
                  <div className="timeline-title">Full Stack Intern</div>
                  <div className="timeline-subtitle">Technofly Solutions · Bengaluru, India</div>
                  <ul className="timeline-desc">
                    <li>Developed and deployed a real-time audio/video chat application using Django, integrating live communication features with secure backend logic.</li>
                    <li>Collaborated with cross-functional teams to deliver scalable, responsive, and user-friendly web interfaces with seamless UX.</li>
                    <li>Enhanced frontend and backend functionality using Python, JavaScript, and RESTful APIs, focusing on robust performance and maintainability.</li>
                  </ul>
                  <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Django', 'Python', 'JavaScript', 'RESTful APIs', 'WebSockets'].map(t => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>
              </FadeCard>
            </div>

            <FadeCard delay={200} direction="left">
              <div className="exp-edu-section-title" style={{ marginTop: 32 }}>🏆 Achievements</div>
            </FadeCard>
            <div className="timeline">
              {[
                { icon: '🔵', title: 'Microsoft AI Odyssey Challenge', when: 'Jan 2024', desc: "Demonstrated strong AI/ML skills and enthusiasm in Microsoft's challenge event." },
                { icon: '🟢', title: 'GDSC Member — Jain University', when: '2022 – 2024', desc: 'Active member of Google Developer Students Club, contributing to tech events and knowledge sharing.' },
                { icon: '⚔️', title: 'CodeWars Coding Challenge', when: 'Nov 2022', desc: 'Competed in algorithmic problem-solving challenge, honing competitive programming skills.' },
                { icon: '📡', title: 'IEEE Xplore Digital Library Contest', when: '2021', desc: 'Participated in innovative research contest, advancing knowledge in technology.' },
              ].map((a, i) => (
                <FadeCard key={a.title} delay={300 + i * 80} direction="left">
                  <div className="glass-card timeline-item" style={{ marginBottom: 16 }}>
                    <div className="timeline-date">{a.when}</div>
                    <div className="timeline-title" style={{ fontSize: '0.95rem' }}>{a.icon} {a.title}</div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.6 }}>{a.desc}</p>
                  </div>
                </FadeCard>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <FadeCard direction="right">
              <div className="exp-edu-section-title">🎓 Education</div>
            </FadeCard>
            <div className="timeline">
              {[
                { date: '2025 – Present', title: 'M.Tech — Computer Science & Engineering', org: 'Amrita Vishwa Vidyapeetham', gpa: null, badge: 'Ongoing', desc: 'Specializing in AI, Machine Learning, and advanced computing systems.' },
                { date: '2020 – 2024', title: 'B.Tech — Computer Science & Engineering', org: 'Jain University', gpa: '9.153 / 10', badge: '9.153 GPA', desc: 'Graduated with distinction. Focus on AI, Data Structures, DBMS, and software engineering.' },
                { date: '2020', title: 'Class 12 — MPC (BIEAP)', org: 'Board of Intermediate Education, AP', gpa: '8.04 / 10', badge: '8.04 GPA', desc: 'Mathematics, Physics, Chemistry stream.' },
                { date: '2018', title: 'Class 10 — BSEAP', org: 'Board of Secondary Education, AP', gpa: '9.7 / 10', badge: '9.7 GPA', desc: 'Exceptional academic performance across all subjects.' },
              ].map((e, i) => (
                <FadeCard key={e.title} delay={100 + i * 100} direction="right">
                  <div className="glass-card timeline-item" style={{ marginBottom: 20 }}>
                    <div className="timeline-date">{e.date}</div>
                    <div className="timeline-title" style={{ fontSize: '1rem' }}>{e.title}</div>
                    <div className="timeline-subtitle">{e.org}</div>
                    {e.gpa && (
                      <div style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-orange)', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.25)', padding: '3px 10px', borderRadius: '100px', marginBottom: 10 }}>
                        {e.badge}
                      </div>
                    )}
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{e.desc}</p>
                  </div>
                </FadeCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
