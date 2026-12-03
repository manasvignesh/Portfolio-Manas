import { useEffect } from 'react';
import { Award, Code2, GraduationCap, Users } from 'lucide-react';
import { AboutAndClosing } from '../components/AboutAndClosing';
import { IDENTITY } from '../data/portfolio';
import './Pages.css';

const TOOLKIT_GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'SQL'],
  },
  {
    label: 'Frontend & Mobile',
    items: ['React', 'React Native / Capacitor', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'SSE', 'PostgreSQL', 'Neon DB', 'Firebase', 'Supabase'],
  },
  {
    label: 'AI & Delivery',
    items: ['LLM APIs', 'n8n Agentic Workflows', 'Multi-Agent Systems', 'Git', 'Google Play Console'],
  },
];

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — AFTER HOURS | Y. Manas Vignesh Varma';
  }, []);

  const milestones = [
    {
      id: 'edu',
      tag: IDENTITY.education.period,
      title: IDENTITY.education.institution,
      detail: IDENTITY.education.degree,
      icon: GraduationCap,
    },
    {
      id: 'cie',
      tag: 'CAMPUS ROLES',
      title: 'Technical Member (CIE) · Class Representative',
      detail: 'Collaborating on student builds at CIE MLRIT and coordinating academic schedules.',
      icon: Users,
    },
    {
      id: 'hack',
      tag: 'COMPETITIONS',
      title: 'AWS Cloud Trek Top 6 Finalist · Hackathons',
      detail: IDENTITY.beyondCode[0].detail,
      icon: Award,
    },
    {
      id: 'oss',
      tag: 'OPEN SOURCE',
      title: IDENTITY.beyondCode[3].title,
      detail: IDENTITY.beyondCode[3].detail,
      icon: Code2,
    },
  ];

  return (
    <>
      <main className="subpage-main">
        <div className="container">
          <div className="about-detail-grid">
            <figure className="about-photo-frame about-studio-frame">
              <div className="about-studio-backdrop" aria-hidden="true">
                <div className="about-studio-rim" />
                <div className="about-studio-fill" />
              </div>
              <picture>
                <source
                  media="(max-width: 760px)"
                  srcSet="/assets/portrait/manas-cutout-mobile.webp"
                  type="image/webp"
                />
                <source srcSet="/assets/portrait/manas-cutout.webp" type="image/webp" />
                <img
                  src="/assets/portrait/manas-cutout.png"
                  alt="Studio portrait of Y. Manas Vignesh Varma wearing a dark collared shirt and CIE MLRIT lanyard"
                  width={940}
                  height={1066}
                />
              </picture>
              <figcaption>
                Y. Manas Vignesh Varma · MLR Institute of Technology, Hyderabad
              </figcaption>
            </figure>

            <div className="about-detail-right">
              <p className="section-eyebrow font-mono-meta">PERSONAL PROFILE</p>
              <h1 className="subpage-title font-display">
                {IDENTITY.aboutHeadlineTop}{' '}
                <span className="font-serif-accent">{IDENTITY.aboutHeadlineAccent.toLowerCase()}</span>
              </h1>
              <p className="subpage-lead">{IDENTITY.aboutBio}</p>

              {/* Compact verified highlights strip strictly sourced from IDENTITY */}
              <section className="about-highlights-strip" aria-label="Verified timeline and highlights">
                {milestones.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="about-highlight-card">
                      <div className="about-highlight-card__head">
                        <Icon size={14} aria-hidden="true" />
                        <span className="font-mono-meta">{item.tag}</span>
                      </div>
                      <h2>{item.title}</h2>
                      <p>{item.detail}</p>
                    </div>
                  );
                })}
              </section>

              {/* Bottom-right grouped Technical Toolkit chips */}
              <section className="about-toolkit-panel" aria-label="Technical Toolkit">
                <h2 className="about-toolkit-heading font-mono-meta">Technical Toolkit</h2>
                <div className="about-toolkit-groups">
                  {TOOLKIT_GROUPS.map((group) => (
                    <div key={group.label} className="about-toolkit-group">
                      <h3>{group.label}</h3>
                      <ul className="tech-pills">
                        {group.items.map((item) => (
                          <li key={item} className="tech-pill">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <AboutAndClosing />
    </>
  );
}
