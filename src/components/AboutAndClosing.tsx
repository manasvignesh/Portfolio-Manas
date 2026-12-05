import { ArrowUpRight, BadgeCheck, Code2, FileDown, Github, Linkedin, Mail, Trophy, Users } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import './Sections.css';

function BeyondIcon({ kind }: { kind: 'trophy' | 'users' | 'badge' | 'code' }) {
  switch (kind) {
    case 'trophy':
      return <Trophy size={16} aria-hidden="true" />;
    case 'users':
      return <Users size={16} aria-hidden="true" />;
    case 'badge':
      return <BadgeCheck size={16} aria-hidden="true" />;
    case 'code':
    default:
      return <Code2 size={16} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-curiosity-heading">
        <div className="about-window-backdrop" aria-hidden="true">
          <img
            src="/assets/env/about-window.webp"
            alt=""
            width={1376}
            height={768}
            loading="lazy"
          />
        </div>

        <div className="container about-grid">
          <div>
            <p className="section-eyebrow font-mono-meta">ABOUT ME</p>
            <h2 id="about-curiosity-heading" className="about-headline font-display">
              <span className="about-headline__top">{IDENTITY.aboutHeadlineTop}</span>
              <span className="about-headline__accent font-serif-accent">
                {IDENTITY.aboutHeadlineAccent.toLowerCase()}
              </span>
            </h2>
            <p className="about-bio">{IDENTITY.aboutBio}</p>
            <p className="about-edu-line">
              {IDENTITY.education.degree} · {IDENTITY.education.institution} ({IDENTITY.education.period})
            </p>

            <ul className="about-domain-tags" aria-label="Areas of work">
              {IDENTITY.domainTags.map((tag) => (
                <li key={tag} className="about-domain-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <aside className="beyond-panel" aria-label="Beyond Code">
            <h3 className="beyond-panel__title">Beyond Code</h3>
            <ul className="beyond-list">
              {IDENTITY.beyondCode.map((item) => (
                <li key={item.id} className="beyond-item">
                  <span className="beyond-item__icon">
                    <BeyondIcon kind={item.icon} />
                  </span>
                  <div className="beyond-item__text">
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="beyond-actions">
              <a href={`mailto:${IDENTITY.links.email}`} className="btn-primary">
                <span>Get in Touch</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href={IDENTITY.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link-btn"
                aria-label="Manas Vignesh Varma on GitHub"
                title="GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>

              <a
                href={IDENTITY.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link-btn"
                aria-label="Manas Vignesh Varma on LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${IDENTITY.links.email}`}
                className="icon-link-btn"
                aria-label={`Email ${IDENTITY.links.email}`}
                title={IDENTITY.links.email}
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
  );
}

export function FooterClosing() {
  return (
      <footer id="contact" className="closing-section">
        <div className="container">
          <div className="closing-card">
            <div>
              <p className="section-eyebrow font-mono-meta">AFTER HOURS · OPEN INBOX</p>
              <h2 className="closing-headline font-display">
                LET&apos;S BUILD <span className="font-serif-accent">something.</span>
              </h2>
              <p className="closing-copy">
                Ideas, collaborations, or just a good conversation about technology — my inbox is
                open at{' '}
                <a href={`mailto:${IDENTITY.links.email}`} className="closing-email-link">
                  {IDENTITY.links.email}
                </a>
                .
              </p>
            </div>

            <div className="closing-links">
              <a
                href={`mailto:${IDENTITY.links.email}`}
                className="btn-primary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={IDENTITY.links.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Résumé (PDF)</span>
              </a>

              <a
                href={IDENTITY.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={IDENTITY.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="site-footer">
            <span>{IDENTITY.fullName} · {IDENTITY.location}</span>
            <span>AFTER HOURS PORTFOLIO · NO TRACKERS</span>
          </div>
        </div>
      </footer>
  );
}

export function AboutAndClosing() {
  return (
    <>
      <AboutSection />
      <FooterClosing />
    </>
  );
}
