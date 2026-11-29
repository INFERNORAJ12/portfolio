import { useState } from 'react';
import {
  Terminal,
  Globe,
  MapPin,
  Languages,
  Award,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Code2,
  Cpu,
  Database,
  Wrench,
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  ArrowRight,
} from 'lucide-react';
import { portfolioData } from './data/portfolioData';

function GithubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | sending | success

  const t = portfolioData[lang];

  const categories = ['All', 'AI & Full-Stack', 'Linux & Systems', 'IoT & Vision'];
  const filteredProjects =
    selectedCategory === 'All'
      ? t.projects
      : t.projects.filter((p) => p.category === selectedCategory);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(t.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('sending');

    // Optional: Replace YOUR_WEB3FORMS_ACCESS_KEY with a free key from https://web3forms.com
    // Until replaced, this falls back cleanly to opening the visitor's mail client with prefilled details.
    const accessKey = 'YOUR_WEB3FORMS_ACCESS_KEY';

    if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${t.contact.email}?subject=${subject}&body=${body}`;
      setSubmitStatus('success');
      setFormState({ name: '', email: '', message: '' });
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      if (res.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
      }
    } catch {
      setSubmitStatus('idle');
    }
  };

  return (
    <>
      {/* Sticky Navigation */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#" className="brand">
            <Terminal size={18} color="#38bdf8" />
            rohithraj<span>.site</span>
          </a>

          <nav className="nav-links">
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="nav-actions">
            <a
              href="https://github.com/INFERNORAJ12"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ padding: '0.42rem 0.75rem' }}
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <button
              className="lang-toggle"
              onClick={() => setLang(lang === 'en' ? 'jp' : 'en')}
              title="Switch Language / 言語切替"
            >
              <Globe size={15} />
              {lang === 'en' ? '日本語 (JP)' : 'English (EN)'}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Hero Section */}
        <div className="hero">
          <div>
            <div className="status-badge">
              <span className="pulse-dot" />
              {t.hero.badge}
            </div>
            <p className="hero-subname">
              {t.hero.greeting} — {t.hero.jpName}
            </p>
            <h1>{t.hero.name}</h1>
            <p className="hero-role">{t.hero.role}</p>
            <p className="hero-summary">{t.hero.summary}</p>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <MapPin size={16} color="#38bdf8" />
                <span>{t.hero.location}</span>
              </div>
              <div className="hero-meta-item">
                <Languages size={16} color="#10b981" />
                <span>{t.hero.languages}</span>
              </div>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                {t.hero.ctaPrimary}
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* System Profile Terminal Card */}
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <span className="terminal-title">rohith@cachyos:~/profile</span>
            </div>
            <div className="terminal-body">
              <div>
                <span className="term-prompt">❯</span> cat profile.json
              </div>
              <div>{'{'}</div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"name"</span>:{' '}
                <span className="term-val">"Rohith Raj (ロヒス・ラジ)"</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"degree"</span>:{' '}
                <span className="term-val">"B.C.A. (Sri Balaji University)"</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"past_role"</span>:{' '}
                <span className="term-val">"C.T.O @ NextUniTech Pvt. Ltd."</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"jlpt"</span>:{' '}
                <span className="term-val">"N4 Certified"</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"awards"</span>: [
                <span className="term-val">"ARAMBH Winner"</span>,{' '}
                <span className="term-val">"T-Hub Finalist"</span>],
              </div>
              <div>
                &nbsp;&nbsp;<span className="term-key">"focus"</span>: [
                <span className="term-val">"Full-Stack"</span>,{' '}
                <span className="term-val">"AI/LLM"</span>,{' '}
                <span className="term-val">"Linux/IoT"</span>]
              </div>
              <div>{'}'}</div>
              <div className="term-comment"># Ready for deployment in Japan & Global teams</div>
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <section id="about">
          <div className="section-header">
            <div className="section-tag">01 // Recognition</div>
            <h2 className="section-title">
              {lang === 'en' ? 'Awards & Incubation' : '受賞歴・採択実績'}
            </h2>
          </div>

          <div className="awards-grid">
            {t.awards.map((award, i) => (
              <div className="award-card" key={i}>
                <Award size={26} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.2rem' }}>{award.title}</h3>
                  <p
                    style={{
                      fontSize: '0.82rem',
                      color: '#38bdf8',
                      fontFamily: 'var(--font-mono)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {award.org}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {award.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience">
          <div className="section-header">
            <div className="section-tag">02 // Career & Academics</div>
            <h2 className="section-title">
              {lang === 'en' ? 'Experience & Education' : '職務経歴・学歴'}
            </h2>
          </div>

          <div className="two-col-grid">
            <div>
              <h3
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1.1rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                }}
              >
                <Briefcase size={17} color="#38bdf8" />
                {lang === 'en' ? 'Work History' : '職歴'}
              </h3>
              <div className="exp-stack">
                {t.experience.map((item, idx) => (
                  <div className="card" key={idx}>
                    <div className="exp-header">
                      <div>
                        <div className="exp-role">{item.role}</div>
                        <div className="exp-company">{item.company}</div>
                      </div>
                      <span className="exp-period">{item.period}</span>
                    </div>
                    <ul className="exp-list">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="tag-row">
                      {item.stack.map((tech, sIdx) => (
                        <span className="tech-tag" key={sIdx}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1.1rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                }}
              >
                <GraduationCap size={17} color="#10b981" />
                {lang === 'en' ? 'Education & Certifications' : '学歴・資格'}
              </h3>
              <div className="exp-stack">
                {t.education.map((edu, idx) => (
                  <div className="card" key={idx}>
                    <span className="exp-period" style={{ display: 'inline-block', marginBottom: '0.6rem' }}>
                      {edu.period}
                    </span>
                    <div className="exp-role" style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                      {edu.degree}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {edu.institution}
                    </div>
                  </div>
                ))}

                <div className="card" style={{ borderColor: 'rgba(56, 189, 248, 0.35)' }}>
                  <span className="exp-period" style={{ display: 'inline-block', marginBottom: '0.6rem' }}>
                    2024
                  </span>
                  <div className="exp-role" style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                    {lang === 'en'
                      ? 'Japanese-Language Proficiency Test (JLPT N4)'
                      : '日本語能力試験 N4 (JLPT N4) 取得'}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {lang === 'en'
                      ? 'Business & technical workplace communication in progress'
                      : '英語（ビジネスレベル）・日本語でのチーム開発・コミュニケーションに対応'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="projects">
          <div className="section-header">
            <div className="section-tag">03 // Engineering Builds</div>
            <h2 className="section-title">
              {lang === 'en' ? 'Featured Projects' : '主な開発プロジェクト実績'}
            </h2>
          </div>

          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <div className="card project-card" key={idx}>
                <div>
                  <div className="project-top">
                    <span className="project-cat">{project.category}</span>
                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                        >
                          <GithubIcon size={18}/>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-highlight">{project.highlights}</div>
                </div>

                <div className="tag-row">
                  {project.stack.map((tech, sIdx) => (
                    <span className="tech-tag" key={sIdx}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills">
          <div className="section-header">
            <div className="section-tag">04 // Tech Stack</div>
            <h2 className="section-title">
              {lang === 'en' ? 'Technical Skills' : '技術スタック・スキル'}
            </h2>
          </div>

          <div className="skills-grid">
            <div className="card">
              <div className="skill-group-title">
                <Code2 size={17} />
                {lang === 'en' ? 'Programming Languages' : 'プログラミング言語'}
              </div>
              <div className="tag-row">
                {t.skills.languages.map((s) => (
                  <span className="tech-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="skill-group-title">
                <Cpu size={17} />
                {lang === 'en' ? 'Frameworks & Engines' : 'フレームワーク・エンジン'}
              </div>
              <div className="tag-row">
                {t.skills.frameworks.map((s) => (
                  <span className="tech-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="skill-group-title">
                <Database size={17} />
                {lang === 'en' ? 'Databases & Cloud' : 'DB・クラウド・インフラ'}
              </div>
              <div className="tag-row">
                {t.skills.databasesCloud.map((s) => (
                  <span className="tech-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="skill-group-title">
                <Wrench size={17} />
                {lang === 'en' ? 'Systems, Vision & Tools' : 'OS・組み込み・ツール'}
              </div>
              <div className="tag-row">
                {t.skills.toolsEmbedded.map((s) => (
                  <span className="tech-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <div className="section-header">
            <div className="section-tag">05 // Connect</div>
            <h2 className="section-title">{t.contact.title}</h2>
          </div>

          <div className="contact-grid">
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {t.contact.subtitle}
              </p>

              <div className="contact-info-list">
                <div className="contact-pill">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Mail size={17} color="#38bdf8" />
                    {t.contact.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="filter-btn"
                    style={{ padding: '0.3rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="contact-pill">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Phone size={17} color="#10b981" />
                    {t.contact.phone}
                  </span>
                </div>

                <a
                  href="https://github.com/INFERNORAJ12"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-pill"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <GithubIcon size={17} />
                    github.com/INFERNORAJ12
                  </span>
                  <ExternalLink size={15} color="#94a3b8" />
                </a>
              </div>
            </div>

            <form className="card contact-form" onSubmit={handleFormSubmit}>
              <input
                type="text"
                required
                className="form-input"
                placeholder={t.contact.namePlaceholder}
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
              <input
                type="email"
                required
                className="form-input"
                placeholder={t.contact.emailPlaceholder}
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
              <textarea
                rows={4}
                required
                className="form-input"
                placeholder={t.contact.messagePlaceholder}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
              <button type="submit" className="btn-primary" disabled={submitStatus === 'sending'}>
                <Send size={16} />
                {submitStatus === 'sending' ? t.contact.sending : t.contact.sendButton}
              </button>
              {submitStatus === 'success' && (
                <p style={{ color: '#10b981', fontSize: '0.88rem' }}>{t.contact.success}</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} Rohith Raj (ロヒス・ラジ) — Built with React & Vite • Hosted on{' '}
          <span style={{ color: '#38bdf8' }}>rohithraj.site</span>
        </div>
      </footer>
    </>
  );
}