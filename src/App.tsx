import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Cpu, Layers, RotateCcw, Terminal } from 'lucide-react';
import {
  CAPABILITIES,
  CHAPTERS,
  CREDENTIALS,
  OPEN_SOURCE_AND_EXPERIENCE,
  PROJECTS,
} from './data/portfolioData';
import {
  CapabilitiesHubSvg,
  ContactEnvelopeSvg,
  HeroBlueprintSvg,
  MergeFlowSvg,
  PortraitBackdropSvg,
  ProjectIsoOverlaySvg,
  StoryExperienceSvg,
  StorySystemSvg,
  StoryWholeSvg,
} from './components/IsometricArt';
import { CursorSwarm } from './components/CursorSwarm';
import { EditorialEntry, TopSpider } from './components/EditorialEntry';
import { ResumeModal } from './components/ResumeModal';

const CATEGORY_FILTERS = ['All work', 'Agentic AI', 'Full-Stack', 'Systems & ML'] as const;
type FilterCategory = (typeof CATEGORY_FILTERS)[number];

const CAPABILITY_ICONS = [Layers, Terminal, Cpu, Code2];

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All work');
  const [projectSearch, setProjectSearch] = useState('');
  const [expandedStudies, setExpandedStudies] = useState<Record<string, boolean>>({});
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllOss, setShowAllOss] = useState(false);
  const [credFilter, setCredFilter] = useState('All credentials');
  const [credSearch, setCredSearch] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);

      let current = CHAPTERS[0].id;
      if (window.scrollY >= 80) {
        for (const ch of CHAPTERS) {
          const el = document.getElementById(ch.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.38 && rect.bottom > 100) {
              current = ch.id;
            }
          }
        }
      }
      setActiveChapter(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCat = selectedCategory === 'All work' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, projectSearch]);

  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 3);

  const visibleOss = showAllOss
    ? OPEN_SOURCE_AND_EXPERIENCE
    : OPEN_SOURCE_AND_EXPERIENCE.slice(0, 2);

  const filteredCredentials = useMemo(() => {
    const q = credSearch.trim().toLowerCase();
    return CREDENTIALS.filter((c) => {
      const matchesCat = credFilter === 'All credentials' || c.category === credFilter;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.detail.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [credFilter, credSearch]);

  const toggleStudy = (id: string) => {
    setExpandedStudies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCapabilityJump = (target: FilterCategory) => {
    setSelectedCategory(target);
    setShowAllProjects(true);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('contact.abhinavjha@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormStatus('Please fill in all fields before sending.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:contact.abhinavjha@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus('Opening your email client with the drafted message.');
  };

  const handleEnterPortfolio = (jumpTarget?: string) => {
    setShowIntro(false);
    if (jumpTarget) {
      setTimeout(() => {
        const el = document.querySelector(jumpTarget);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <>
      {showIntro && (
        <EditorialEntry
          onEnter={handleEnterPortfolio}
          onOpenResume={() => setResumeOpen(true)}
        />
      )}
      <div
        className="reading-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <CursorSwarm />
      <TopSpider />

      {/* Desktop Header */}
      <header className="site-header">
        <a href="#home" className="wordmark">
          abhinav
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">
            Let’s talk <ArrowRight size={15} className="arrow-icon" />
          </a>
        </nav>
      </header>

      {/* Mobile Pill Navbar */}
      <nav className="msh-pill-navbar" aria-label="Mobile navigation">
        <a href="#home" className="wordmark" style={{ fontSize: '22px' }}>
          abhinav
        </a>
        <div style={{ display: 'flex', gap: '14px', fontSize: '14px', fontWeight: 600 }}>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact" style={{ color: 'var(--blue)' }}>
            Talk
          </a>
        </div>
      </nav>

      {/* Right-Edge Chapter Rail */}
      <aside className="chapter-rail" aria-label="Story chapters">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`chapter-link ${isActive ? 'is-active' : ''}`}
              aria-label={ch.label}
            >
              <span className="chapter-index">{ch.index}</span>
              <span className="chapter-marker" />
              <span className="chapter-tooltip">{ch.label}</span>
            </a>
          );
        })}
      </aside>

      <main>
        {/* 1. HERO */}
        <section id="home" className="hero">
          <p className="hero-meta">AI ENGINEER · QUANT RESEARCHER · FULL-STACK DEVELOPER</p>
          <h1>
            Autonomous systems. Useful <em>AI.</em>
          </h1>
          <p className="hero-lead">
            I’m Abhinav Jha, an IIT Madras Data Science &amp; IIIT Manipur ECE student, Research Consultant at
            WorldQuant BRAIN, and AI Engineer. I build multi-agent systems, ML pipelines, and full-stack web apps.
          </p>

          <a href="#story" className="round-link">
            <span>Scroll to explore</span>
            <span className="round-arrow">
              <ArrowDown size={20} />
            </span>
          </a>

          <div className="hero-baseline">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setResumeOpen(true)}
            >
              View résumé <ArrowRight size={16} className="arrow-icon" />
            </button>
            <a
              href="https://github.com/Youngmaster0304"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary-link"
            >
              GitHub (@Youngmaster0304) <ArrowRight size={14} className="arrow-icon" />
            </a>
          </div>

          <figure className="hero-blueprint">
            <HeroBlueprintSvg />
            <ol className="hero-blueprint-labels">
              <li>
                <span className="tier-idx">01</span>
                <span className="tier-name">Interfaces</span>
              </li>
              <li>
                <span className="tier-idx">02</span>
                <span className="tier-name">Systems</span>
              </li>
              <li>
                <span className="tier-idx">03</span>
                <span className="tier-name">Intelligence</span>
              </li>
            </ol>
          </figure>
        </section>

        {/* 2. STORY / APPROACH */}
        <section id="story" className="story-section">
          <div className="story-passages">
            <motion.article
              className="story-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0 }}
            >
              <span className="story-index">01 / THE EXPERIENCE</span>
              <StoryExperienceSvg />
              <h2>Start with the human.</h2>
              <p>
                A clear interface makes a complicated AI workflow feel effortless. I build responsive experiences around
                the people using them.
              </p>
            </motion.article>

            <motion.article
              className="story-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="story-index">02 / THE SYSTEM</span>
              <StorySystemSvg />
              <h2>Give the idea a backbone.</h2>
              <p>
                Behind every interaction: FastAPI &amp; Node.js contracts, thoughtful data models, and multi-agent
                orchestration that connect the parts.
              </p>
            </motion.article>

            <motion.article
              className="story-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="story-index">03 / THE WHOLE</span>
              <StoryWholeSvg />
              <h2>
                Make it work. <em>Together.</em>
              </h2>
              <p>
                Frontend, backend, and quantitative intelligence, considered as one system. Here’s what that looks like
                in practice.
              </p>
            </motion.article>
          </div>
        </section>

        {/* 3. SELECTED WORK / PROJECTS */}
        <section id="projects" className="work">
          <div className="work-introduction">
            <h2>
              Less theory.
              <br />
              <em>More proof.</em>
            </h2>
            <p className="work-subtitle">
              Real problems. Working prototypes. A look at what happens when the pieces come together.
            </p>
            <div className="work-controls">
              <div className="filter-row" role="group" aria-label="Filter projects">
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="search-row">
                <input
                  type="search"
                  className="underline-input"
                  placeholder="Search projects or technologies"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  aria-label="Search projects or technologies"
                />
                <span className="project-count">
                  Showing {visibleProjects.length} of {filteredProjects.length} projects
                </span>
              </div>
            </div>
          </div>

          <div className="project-list">
            {visibleProjects.map((project, idx) => {
              const spanClass =
                idx === 0 ? 'is-featured' : idx < 3 ? 'is-half' : 'is-third';
              const isOpen = !!expandedStudies[project.id];

              return (
                <article key={project.id} className={`project-card ${spanClass}`}>
                  <div className="project-visual">
                    <div className="project-visual-inner">
                      <div className="project-mockup-bar">
                        <div className="project-mockup-dots">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span>{project.mockupHeader}</span>
                      </div>
                      <div className="project-mockup-body">
                        {project.mockupRows.map((row) => (
                          <div key={row.label} className="project-mockup-node">
                            <span>{row.label}</span>
                            <span className="tag">{row.tag}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <ProjectIsoOverlaySvg />
                  </div>

                  <div className="project-body">
                    <div className="project-kicker">
                      <span className="project-num">{project.num}</span>
                      <span className="project-cat">{project.category}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <p className="project-desc">{project.description}</p>
                    <p className="project-stack">{project.stack.join(' · ')}</p>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="action-link is-study"
                        onClick={() => toggleStudy(project.id)}
                      >
                        {isOpen ? 'Close study' : 'Read the study'}{' '}
                        <ArrowRight size={15} className="arrow-icon" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="action-link"
                        >
                          Live site <ArrowRight size={15} className="arrow-icon" />
                        </a>
                      )}
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="action-link"
                      >
                        View code <ArrowRight size={15} className="arrow-icon" />
                      </a>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="case-study">
                      <div className="case-study-block">
                        <h4>The challenge</h4>
                        <p>{project.study.challenge}</p>
                      </div>
                      <div className="case-study-block">
                        <h4>My contribution</h4>
                        <p>{project.study.contribution}</p>
                      </div>
                      <div className="case-study-block">
                        <h4>Architecture</h4>
                        <p>{project.study.architecture}</p>
                      </div>
                      <div className="case-study-block">
                        <h4>Project scope</h4>
                        <p>{project.study.scope}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {filteredProjects.length > 3 && (
            <div className="work-expand">
              <button
                type="button"
                className="expand-btn"
                onClick={() => setShowAllProjects((v) => !v)}
              >
                {showAllProjects
                  ? 'Show fewer projects −'
                  : `Expand all projects (${filteredProjects.length - 3} more) +`}
              </button>
            </div>
          )}
        </section>

        {/* 4. ABOUT */}
        <section id="about" className="about section-pad">
          <div className="about-grid">
            <figure className="portrait">
              <div className="portrait-stage">
                <PortraitBackdropSvg />
                <img
                  src="/abhinav-portrait.jpg"
                  alt="Abhinav Jha"
                  className="portrait-img"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
              <figcaption className="portrait-caption">
                <strong>Abhinav Jha</strong>
                <span>Imphal, Manipur, India</span>
              </figcaption>
            </figure>

            <div className="about-copy">
              <h2>
                Curiosity is the <em>constant.</em>
              </h2>
              <p className="about-lead">
                I like understanding how complex systems work. Then engineering them to work autonomously.
              </p>
              <p className="about-body">
                I’m pursuing dual undergraduate degrees—a B.S. in Data Science and Application at IIT Madras and a
                B.Tech in Electronics and Communication at IIIT Manipur (2025 – Present)—bridging foundational
                mathematics, quantitative modeling, and full-stack software engineering.
              </p>
              <p className="about-body">
                Outside the classroom, I serve as a Research Consultant at WorldQuant BRAIN developing statistical alpha
                signals, build AI-powered frontend workflows at FlyRank AI, and previously engineered LLM applications at
                DecodeLabs while leading campus communities like Synapse Club and Catalyst Club.
              </p>
            </div>
          </div>
        </section>

        {/* 5. CAPABILITIES & ARCHITECTURE */}
        <section id="skills" className="capabilities-section">
          <div className="capabilities-header">
            <div>
              <span className="section-kicker">Capabilities &amp; Architecture</span>
              <h2>
                A connected <em>way of thinking.</em>
              </h2>
              <p className="capabilities-subtitle">
                Tools change with the problem. What stays constant is designing interfaces, APIs, and AI reasoning
                pipelines as one cohesive architecture.
              </p>
            </div>
            <div className="iso-connected-wrap">
              <CapabilitiesHubSvg />
            </div>
          </div>

          <div className="capabilities-grid">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <article key={cap.index} className="capability-card">
                  <div className="capability-top">
                    <span className="capability-badge">{cap.index}</span>
                    <span className="capability-icon-wrap">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3>{cap.title}</h3>
                  <p className="capability-sub">{cap.subtitle}</p>
                  <p className="capability-desc">{cap.description}</p>
                  <div className="skill-chips">
                    {cap.skills.map((skill) => (
                      <span key={skill} className="skill-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="capability-footer">
                    <span className="proven-in">
                      Proven in: <strong>{cap.provenIn}</strong>
                    </span>
                    <button
                      type="button"
                      className="btn-outline-blue"
                      onClick={() => handleCapabilityJump(cap.filterTarget)}
                    >
                      View projects <ArrowRight size={14} className="arrow-icon" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 6. EXPERIENCE & OPEN SOURCE */}
        <section id="open-source" className="open-source section-pad">
          <div className="os-header">
            <div>
              <h2>
                Built in <em>the open.</em>
              </h2>
              <p className="os-subtitle">
                Industry internships, quantitative research, and open-source contributions shipped in production.
              </p>
            </div>
            <div className="iso-connected-wrap">
              <MergeFlowSvg />
            </div>
          </div>

          {visibleOss.map((item) => (
            <article key={item.title} className="os-item">
              <div className="os-left">
                <span className="os-meta-pill">{item.badge}</span>
                <h3>{item.title}</h3>
                <p className="os-summary">{item.summary}</p>
                <p className="os-desc">{item.description}</p>
                <div className="os-links">
                  {item.links.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.url}
                      target={lnk.url.startsWith('#') ? undefined : '_blank'}
                      rel={lnk.url.startsWith('#') ? undefined : 'noreferrer'}
                    >
                      {lnk.label} <ArrowRight size={15} className="arrow-icon" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="os-proof">
                <div className="os-code">
                  {item.codeLines.map((line, i) => (
                    <span
                      key={i}
                      className={`os-code-line ${
                        line.type === 'removed'
                          ? 'is-removed'
                          : line.type === 'added'
                          ? 'is-added'
                          : ''
                      }`}
                    >
                      {line.text}
                    </span>
                  ))}
                </div>
                <p className="os-proof-caption">{item.caption}</p>
              </div>
            </article>
          ))}

          {OPEN_SOURCE_AND_EXPERIENCE.length > 2 && (
            <div style={{ marginTop: '24px' }}>
              <button
                type="button"
                className="expand-btn"
                onClick={() => setShowAllOss((v) => !v)}
              >
                {showAllOss
                  ? 'Show fewer items −'
                  : `Expand all experience & OSS (${OPEN_SOURCE_AND_EXPERIENCE.length - 2} more) +`}
              </button>
            </div>
          )}
        </section>

        {/* 7. CREDENTIALS & LEADERSHIP */}
        <section id="certificates" className="credentials section-pad">
          <div className="credentials-header">
            <div>
              <h2>
                Always <em>in progress.</em>
              </h2>
              <p className="credentials-subtitle">
                Certifications, quantitative research, campus leadership, and open-source milestones.
              </p>
            </div>
            <div className="credentials-controls">
              <select
                className="cred-select"
                aria-label="Filter credentials"
                value={credFilter}
                onChange={(e) => setCredFilter(e.target.value)}
              >
                <option value="All credentials">All credentials</option>
                <option value="Certifications">Certifications</option>
                <option value="Leadership">Leadership</option>
                <option value="Open Source">Open Source</option>
              </select>
              <input
                type="search"
                className="underline-input"
                placeholder="Search credentials"
                value={credSearch}
                onChange={(e) => setCredSearch(e.target.value)}
                aria-label="Search credentials"
              />
            </div>
          </div>

          <div className="credential-list">
            {filteredCredentials.map((cred) => (
              <details
                key={cred.id}
                className={`credential-card ${cred.isPodium ? 'is-podium' : ''}`}
              >
                <summary className="credential-summary">
                  {cred.image && (
                    <div className="podium-media">
                      <img src={cred.image} alt={cred.title} />
                      {cred.badgeText && (
                        <span className="podium-badge">{cred.badgeText}</span>
                      )}
                    </div>
                  )}
                  <div className="credential-body">
                    <div>
                      <div className="credential-title">{cred.title}</div>
                      <div className="credential-issuer">{cred.issuer}</div>
                    </div>
                    <div className="credential-footer-row">
                      <span className="credential-date">{cred.date}</span>
                      <ArrowRight size={16} className="arrow-icon" />
                    </div>
                  </div>
                </summary>
                <div className="credential-detail">
                  {cred.image ? (
                    <img src={cred.image} alt={cred.title} />
                  ) : (
                    <div
                      style={{
                        padding: '24px',
                        background: '#ffffff',
                        border: '1.5px solid var(--ink)',
                        fontWeight: 700,
                        color: 'var(--blue)',
                      }}
                    >
                      {cred.issuer} · {cred.date}
                    </div>
                  )}
                  <div>
                    <p>{cred.detail}</p>
                    {cred.link && (
                      <a
                        href={cred.link}
                        target="_blank"
                        rel="noreferrer"
                        className="action-link is-study"
                      >
                        View profile <ArrowRight size={15} className="arrow-icon" />
                      </a>
                    )}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 8. CONTACT */}
        <section id="contact" className="contact section-pad">
          <div className="contact-grid">
            <div className="contact-intro">
              <h2>
                Let’s make <em>something matter.</em>
              </h2>
              <p className="contact-lead">
                Have an AI engineering role, quantitative research collaboration, or product idea worth building? I’d
                like to hear it.
              </p>

              <ContactEnvelopeSvg />

              <div className="contact-links">
                <a href="mailto:contact.abhinavjha@gmail.com" className="email-link">
                  contact.abhinavjha@gmail.com <ArrowRight size={18} className="arrow-icon" />
                </a>
                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                  {copiedEmail ? 'Copied to clipboard!' : 'Copy email address'}
                </button>
                <div className="social-row">
                  <a
                    href="https://github.com/Youngmaster0304"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <ArrowRight size={14} className="arrow-icon" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abhinav-jha-a70304382/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowRight size={14} className="arrow-icon" />
                  </a>
                  <a href="tel:+917359509434">
                    +91 7359509434 <ArrowRight size={14} className="arrow-icon" />
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="How should I address you?"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>

              <div className="form-field is-grow">
                <label htmlFor="contact-message">What’s on your mind?</label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me a little about it…"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              {formStatus && <p className="form-status">{formStatus}</p>}

              <button type="submit" className="send-button">
                <span>Send message</span>
                <ArrowRight size={18} className="arrow-icon" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="footer-wordmark">
          abhinav
        </a>
        <span className="footer-copy">© 2026 Abhinav Jha</span>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setShowIntro(true)}
            style={{
              background: 'transparent',
              border: '1px solid rgba(198, 213, 237, 0.45)',
              color: '#ffffff',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <RotateCcw size={13} /> Replay intro
          </button>
          <a href="#home" className="footer-top">
            Back to the beginning{' '}
            <span className="arrow-up">
              <ArrowRight size={15} />
            </span>
          </a>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
