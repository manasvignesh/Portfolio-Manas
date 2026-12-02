import { useEffect } from 'react';
import { AboutAndClosing } from '../components/AboutAndClosing';
import { IDENTITY } from '../data/portfolio';
import './Pages.css';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — AFTER HOURS | Y. Manas Vignesh Varma';
  }, []);

  return (
    <>
      <main className="subpage-main">
        <div className="container">
          <div className="about-detail-grid">
            <figure className="about-photo-frame">
              <img
                src="/assets/portrait/manas-original.jpg"
                alt="Y. Manas Vignesh Varma at MLR Institute of Technology"
                width={420}
                height={490}
              />
              <figcaption>
                Y. Manas Vignesh Varma · MLR Institute of Technology, Hyderabad
              </figcaption>
            </figure>

            <div>
              <p className="section-eyebrow font-mono-meta">PERSONAL PROFILE</p>
              <h1 className="subpage-title font-display">
                {IDENTITY.aboutHeadlineTop}{' '}
                <span className="font-serif-accent">{IDENTITY.aboutHeadlineAccent.toLowerCase()}</span>
              </h1>
              <p className="subpage-lead">{IDENTITY.aboutBio}</p>

              <div style={{ marginTop: '2rem', display: 'grid', gap: '1.25rem' }}>
                <div>
                  <h2 className="font-mono-meta" style={{ fontSize: '0.75rem', color: 'var(--amber-tungsten)', margin: '0 0 0.4rem' }}>
                    Education
                  </h2>
                  <p style={{ margin: 0, color: 'var(--ivory-warm)' }}>
                    {IDENTITY.education.degree} — {IDENTITY.education.institution} ({IDENTITY.education.period})
                  </p>
                </div>

                <div>
                  <h2 className="font-mono-meta" style={{ fontSize: '0.75rem', color: 'var(--amber-tungsten)', margin: '0 0 0.4rem' }}>
                    Technical Toolkit
                  </h2>
                  <p style={{ margin: 0, color: 'var(--ivory-muted)', lineHeight: 1.7 }}>
                    <strong style={{ color: '#fff' }}>Languages:</strong> Python, TypeScript, JavaScript, Java, C, SQL
                    <br />
                    <strong style={{ color: '#fff' }}>Frontend &amp; Mobile:</strong> React, React Native / Capacitor, HTML5, CSS3, Tailwind CSS
                    <br />
                    <strong style={{ color: '#fff' }}>Backend &amp; Data:</strong> Node.js, Express.js, REST APIs, Socket.io, SSE, PostgreSQL, Neon DB, Firebase, Supabase
                    <br />
                    <strong style={{ color: '#fff' }}>AI &amp; Delivery:</strong> LLM API integration, n8n agentic workflows, Multi-Agent Systems, Git, Google Play Console
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AboutAndClosing />
      </main>
    </>
  );
}
