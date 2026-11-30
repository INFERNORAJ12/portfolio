import { useEffect, useRef, useState } from 'react';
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

/* ---------- GitHub icon ---------- */
function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/* ---------- Reveal on scroll (plays once, stays visible) ---------- */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Count-up number ---------- */
function CountUp({ to, suffix = '' }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setN(to);
      return;
    }
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          io.disconnect();
          const start = performance.now();
          const duration = 1400;
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [scrolled, setScrolled] = useState(false);

  const t = portfolioData[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const categories = ['All', 'AI & Full-Stack', 'Linux & Systems', 'IoT & Vision'];
  const filteredProjects =
    selectedCategory === 'All'
      ? t.projects
      : t.projects.filter((p) => p.category === selectedCategory);

  const yearsBuilding = new Date().getFullYear() - 2019;
  const stats = [
    { value: yearsBuilding, suffix: '+', label: lang === 'en' ? 'Years building' : '開発年数' },
    { value: t.projects.length, suffix: '', label: lang === 'en' ? 'Projects shipped' : '開発プロジェクト' },
    { value: t.awards.length, suffix: '', label: lang === 'en' ? 'Awards & incubation' : '受賞・採択' },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(t.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('sending');

    // Replace with your free key from https://web3forms.com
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
      } else {
        setSubmitStatus('idle');
      }
    } catch {
      setSubmitStatus('idle');
    }
  };

  return (
    <>
      {/* Ambient background orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#" className="brand">
            <Terminal size={18} />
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
              className="icon-btn"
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
              {lang === 'en' ? '日本語' : 'English'}
            </button>
          </div>
        </div>

        {/* Phone quick-links bar */}
        <nav className="mobile-nav">
          <a href="#about">{t.nav.about}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
      </header>

      <main className="container">
        {/* Hero */}
        <div className="hero">
          <div>
            <div className="status-badge anim-up" style={{ '--d': '0ms' }}>
              <span className="pulse-dot" />
              {t.hero.badge}
            </div>
            <p className="hero-subname anim-up" style={{ '--d': '120ms' }}>
              {t.hero.greeting} — {t.hero.jpName}
            </p>
            <h1 className="anim-up" style={{ '--d': '200ms' }}>
              <span className="gradient-text">{t.hero.name}</span>
            </h1>
            <p className="hero-role anim-up" style={{ '--d': '280ms' }}>
              {t.hero.role}
            </p>
            <p className="hero-summary anim-up" style={{ '--d': '360ms' }}>
              {t.hero.summary}
            </p>

            <div className="hero-meta anim-up" style={{ '--d': '440ms' }}>
              <div className="hero-meta-item">
                <MapPin size={16} />
                <span>{t.hero.location}</span>
              </div>
              <div className="hero-meta-item">
                <Languages size={16} />
                <span>{t.hero.languages}</span>
              </div>
            </div>

            <div className="hero-buttons anim-up" style={{ '--d': '520ms' }}>
              <a href="#projects" className="btn-primary">
                {t.hero.ctaPrimary}
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Terminal card (hidden on phones via CSS) */}
          <div className="terminal-card anim-up" style={{ '--d': '300ms' }}>
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <span className="terminal-title">rohith@cachyos:~/profile</span>
            </div>
            <div className="terminal-body">
              <div className="term-line" style={{ '--d': '600ms' }}>
                <span className="term-prompt">❯</span> cat profile.json
              </div>
              <div className="term-line" style={{ '--d': '800ms' }}>{'{'}</div>
              <div className="term-line" style={{ '--d': '950ms' }}>
                &nbsp;&nbsp;<span className="term-key">"name"</span>:{' '}
                <span className="term-val">"Rohith Raj (ロヒス・ラジ)"</span>,
              </div>
              <div className="term-line" style={{ '--d': '1100ms' }}>
                &nbsp;&nbsp;<span className="term-key">"degree"</span>:{' '}
                <span className="term-val">"B.C.A. (Sri Balaji University)"</span>,
              </div>
              <div className="term-line" style={{ '--d': '1250ms' }}>
                &nbsp;&nbsp;<span className="term-key">"past_role"</span>:{' '}
                <span className="term-val">"C.T.O @ NextUniTech Pvt. Ltd."</span>,
              </div>
              <div className="term-line" style={{ '--d': '1400ms' }}>
                &nbsp;&nbsp;<span className="term-key">"jlpt"</span>:{' '}
                <span className="term-val">"N4 Certified"</span>,
              </div>
              <div className="term-line" style={{ '--d': '1550ms' }}>
                &nbsp;&nbsp;<span className="term-key">"awards"</span>: [
                <span className="term-val">"ARAMBH Winner"</span>,{' '}
                <span className="term-val">"T-Hub Finalist"</span>],
              </div>
              <div className="term-line" style={{ '--d': '1700ms' }}>
                &nbsp;&nbsp;<span className="term-key">"focus"</span>: [
                <span className="term-val">"Full-Stack"</span>,{' '}
                <span className="term-val">"AI/LLM"</span>,{' '}
                <span className="term-val">"Linux/IoT"</span>]
              </div>
              <div className="term-line" style={{ '--d': '1850ms' }}>{'}'}</div>
              <div className="term-line term-comment" style={{ '--d': '2000ms' }}>
                # Ready for deployment in Japan & Global teams
                <span className="caret" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <Reveal>
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-value">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Awards */}
        <section id="about">
          <Reveal>
            <div className="section-header">
              <div className="section-tag">01 // Recognition</div>
              <h2 className="section-title">
                {lang === 'en' ? 'Awards & Incubation' : '受賞歴・採択実績'}
              </h2>
            </div>
          </Reveal>

          <div className="awards-grid">
            {t.awards.map((award, i) => (
              <Reveal key={award.title} delay={i * 120}>
                <div className="award-card">
                  <div className="award-icon">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3>{award.title}</h3>
                    <p className="award-org">{award.org}</p>
                    <p className="muted">{award.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience">
          <Reveal>
            <div className="section-header">
              <div className="section-tag">02 // Career & Academics</div>
              <h2 className="section-title">
                {lang === 'en' ? 'Experience & Education' : '職務経歴・学歴'}
              </h2>
            </div>
          </Reveal>

          <div className="two-col-grid">
            <div>
              <h3 className="sub-heading">
                <Briefcase size={17} />
                {lang === 'en' ? 'Work History' : '職歴'}
              </h3>
              <div className="exp-stack">
                {t.experience.map((item, idx) => (
                  <Reveal key={item.role} delay={idx * 120}>
                    <div className="card">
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
                        {item.stack.map((tech) => (
                          <span className="tech-tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="sub-heading">
                <GraduationCap size={17} />
                {lang === 'en' ? 'Education & Certifications' : '学歴・資格'}
              </h3>
              <div className="exp-stack">
                {t.education.map((edu, idx) => (
                  <Reveal key={edu.degree} delay={idx * 120}>
                    <div className="card">
                      <span className="exp-period">{edu.period}</span>
                      <div className="edu-degree">{edu.degree}</div>
                      <div className="muted">{edu.institution}</div>
                    </div>
                  </Reveal>
                ))}

                <Reveal delay={240}>
                  <div className="card card-highlight">
                    <span className="exp-period">2024</span>
                    <div className="edu-degree">
                      {lang === 'en'
                        ? 'Japanese-Language Proficiency Test (JLPT N4)'
                        : '日本語能力試験 N4 (JLPT N4) 取得'}
                    </div>
                    <div className="muted small">
                      {lang === 'en'
                        ? 'Business & technical workplace communication in progress'
                        : '英語（ビジネスレベル）・日本語でのチーム開発・コミュニケーションに対応'}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <Reveal>
            <div className="section-header">
              <div className="section-tag">03 // Engineering Builds</div>
              <h2 className="section-title">
                {lang === 'en' ? 'Featured Projects' : '主な開発プロジェクト実績'}
              </h2>
            </div>
          </Reveal>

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
              <div
                className="card project-card pop-in"
                key={`${selectedCategory}-${project.title}`}
                style={{ '--d': `${idx * 80}ms` }}
              >
                <div>
                  <div className="project-top">
                    <span className="project-cat">{project.category}</span>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
                          <GithubIcon size={18} />
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} Live Demo`}>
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
                  {project.stack.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <Reveal>
            <div className="section-header">
              <div className="section-tag">04 // Tech Stack</div>
              <h2 className="section-title">
                {lang === 'en' ? 'Technical Skills' : '技術スタック・スキル'}
              </h2>
            </div>
          </Reveal>

          <div className="skills-grid">
            {[
              {
                icon: <Code2 size={17} />,
                title: lang === 'en' ? 'Programming Languages' : 'プログラミング言語',
                items: t.skills.languages,
              },
              {
                icon: <Cpu size={17} />,
                title: lang === 'en' ? 'Frameworks & Engines' : 'フレームワーク・エンジン',
                items: t.skills.frameworks,
              },
              {
                icon: <Database size={17} />,
                title: lang === 'en' ? 'Databases & Cloud' : 'DB・クラウド・インフラ',
                items: t.skills.databasesCloud,
              },
              {
                icon: <Wrench size={17} />,
                title: lang === 'en' ? 'Systems, Vision & Tools' : 'OS・組み込み・ツール',
                items: t.skills.toolsEmbedded,
              },
            ].map((group, i) => (
              <Reveal key={group.title} delay={i * 100}>
                <div className="card">
                  <div className="skill-group-title">
                    {group.icon}
                    {group.title}
                  </div>
                  <div className="tag-row">
                    {group.items.map((s) => (
                      <span className="tech-tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <Reveal>
            <div className="section-header">
              <div className="section-tag">05 // Connect</div>
              <h2 className="section-title">{t.contact.title}</h2>
            </div>
          </Reveal>

          <div className="contact-grid">
            <Reveal>
              <div>
                <p className="muted">{t.contact.subtitle}</p>

                <div className="contact-info-list">
                  <div className="contact-pill">
                    <span className="pill-left">
                      <Mail size={17} />
                      {t.contact.email}
                    </span>
                    <button onClick={handleCopyEmail} className="filter-btn copy-btn">
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="contact-pill">
                    <span className="pill-left">
                      <Phone size={17} />
                      {t.contact.phone}
                    </span>
                  </div>

                  <a
                    href="https://github.com/INFERNORAJ12"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-pill link-pill"
                  >
                    <span className="pill-left">
                      <GithubIcon size={17} />
                      github.com/INFERNORAJ12
                    </span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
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
                {submitStatus === 'success' && <p className="success-msg">{t.contact.success}</p>}
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} Rohith Raj (ロヒス・ラジ) — Built with React & Vite •{' '}
          <span className="gradient-text">rohithraj.site</span>
        </div>
      </footer>
    </>
  );
}
