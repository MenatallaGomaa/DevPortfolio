import { useEffect, useRef, useState } from 'react'
import { content, ui, getInitialLanguage } from './i18n'
import './App.css'

function useInView(options = {}) {
  const [inView, setInView] = useState(false)
  const ref = useRef(null)
  const { rootMargin = '0px 0px -80px 0px', threshold = 0.1 } = options
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin, threshold })
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin, threshold])
  return [ref, inView]
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || (window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'))
  const [lang, setLang] = useState(getInitialLanguage)
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [aboutRef, aboutInView] = useInView()
  const [expRef, expInView] = useInView()
  const [educationRef, educationInView] = useInView()
  const [certificationsRef, certificationsInView] = useInView()
  const [projectsRef, projectsInView] = useInView()
  const [skillsRef, skillsInView] = useInView()
  const [contactRef, contactInView] = useInView()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('portfolio-lang', lang)
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].metaDescription)
  }, [lang])

  const t = ui[lang]
  const { profile, about, experience, education, projects, skills, certifications } = content[lang]

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) {
      setNavOpen(false)
      return
    }
    setNavOpen(false)
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.scrollIntoView()
      return
    }
    const duration = 800 // ms
    const start = window.scrollY
    const end = el.getBoundingClientRect().top + start
    const startTime = performance.now()
    const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      window.scrollTo(0, start + (end - start) * easeInOutCubic(progress))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  const handleNavClick = (e) => {
    const href = e.currentTarget.getAttribute('href')
    if (href?.startsWith('#')) {
      e.preventDefault()
      scrollTo(href.slice(1))
    }
  }

  const nameSlug = profile.name.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="site-wrap">
      {/* Header */}
      <header className="site-header">
        <div className="header-left">
          <a href="#top" className="site-name" onClick={(e) => { e.preventDefault(); setNavOpen(false); window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>{profile.name.toUpperCase()}</a>
          <button type="button" className="nav-toggle" onClick={() => setNavOpen(!navOpen)} aria-expanded={navOpen} aria-label={t.toggleMenu}>
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
          </button>
        </div>
        <nav className={`site-nav ${navOpen ? 'open' : ''}`}>
          <a href="#about" onClick={handleNavClick}>{t.nav.about}</a>
          <a href="#projects" onClick={handleNavClick}>{t.nav.projects}</a>
          <a href="#experience" onClick={handleNavClick}>{t.nav.experience}</a>
          <a href="#education" onClick={handleNavClick}>{t.nav.education}</a>
          <a href="#certifications" onClick={handleNavClick}>{t.nav.certifications}</a>
          <a href="#skills" onClick={handleNavClick}>{t.nav.skills}</a>
          <a href="#contact" onClick={handleNavClick}>{t.nav.contact}</a>
        </nav>
        <div className="header-right">
          <span className="code-icon" aria-hidden="true">&lt;/&gt;</span>
          <button
            type="button"
            className="lang-toggle has-tooltip"
            data-tooltip={t.switchLanguage}
            onClick={() => setLang(l => l === 'en' ? 'de' : 'en')}
            aria-label={t.switchLanguage}
          >
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
            <span className="lang-sep" aria-hidden="true">/</span>
            <span className={lang === 'de' ? 'active' : ''}>DE</span>
          </button>
          <button
            type="button"
            className="theme-toggle has-tooltip"
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
            data-tooltip={theme === 'dark' ? t.themeToLight : t.themeToDark}
          >
            <span className="theme-toggle-track">
              <span className="theme-toggle-thumb" />
            </span>
          </button>
        </div>
      </header>

      {/* Terminal hero */}
      <section className="hero-terminal">
        <div className="hero-terminal-inner">
          {profile.image && (
            <div className="hero-photo-wrap">
              <img src={profile.image} alt={profile.name} className="hero-photo" width="200" height="200" />
            </div>
          )}
          <div className="hero-terminal-content">
          <div className="terminal-block">
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-role">
              {profile.title} <span className="hero-stack">· {profile.stack}</span>
            </p>
            <p className="terminal-command">
              <span className="terminal-prompt">&gt;</span> npx create-{nameSlug}-portfolio
            </p>
            <p className="terminal-output">{profile.tagline}</p>
            <p className="terminal-status">
              <span className="status-dot" />
              {t.available}
            </p>
          </div>
          <div className="hero-ctas">
            <a href={profile.cvUrl} className="btn btn-primary" download="Menatalla-Gomaa-CV.pdf">{t.downloadCv}</a>
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent(t.emailSubject)}`} className="btn btn-secondary">{t.emailMe}</a>
          </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" ref={aboutRef} className={`section section-reveal ${aboutInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{about.headline}</h2>
        <div className="about-block">
          {about.lead && <p className="about-lead">{about.lead}</p>}
          {about.paragraphs.map((p, i) => (
            <p key={i} className="about-p">{p}</p>
          ))}
          {about.skillsFocus && about.skillsFocus.length > 0 && (
            <div className="about-focus">
              <h3 className="about-focus-title">{about.skillsFocusTitle}</h3>
              <ul className="about-focus-list">
                {about.skillsFocus.map((item, i) => (
                  <li key={i} className="about-focus-item">
                    <span className="about-focus-icon" aria-hidden="true">{item.icon}</span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" ref={projectsRef} className={`section section-reveal ${projectsInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{t.featuredProjects}</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <article key={proj.title} className="project-card">
              <div className="project-card-image">
                <div className="project-card-placeholder" />
                {proj.image && (
                  <img
                    src={proj.image}
                    alt=""
                    loading="lazy"
                    className="project-card-img"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </div>
              <div className="project-card-body">
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                <div className="project-card-tags">
                  {proj.tags?.map((tag, j) => <span key={j}>{tag}</span>)}
                </div>
                <div className="project-card-links">
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" aria-label={t.codeFor(proj.title)}>{t.code}</a>
                  {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={t.liveFor(proj.title)}>{t.live}</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" ref={expRef} className={`section section-reveal ${expInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{t.nav.experience}</h2>
        <ul className="experience-list">
          {experience.map((job, i) => (
            <li key={i} className="experience-item">
              <div className="experience-header">
                {job.logo && (
                  <img src={job.logo} alt="" className="experience-logo" onError={(e) => { e.target.style.display = 'none'; }} />
                )}
                <div className="experience-header-text">
                  <h3>{job.role}</h3>
                  <span className="company">{job.company}</span>
                  <span className="period">{job.period}</span>
                </div>
              </div>
              {Array.isArray(job.description) ? (
                <ul className="experience-bullets">
                  {job.description.map((line, k) => <li key={k}>{line}</li>)}
                </ul>
              ) : (
                <p className="experience-desc">{job.description}</p>
              )}
              {job.tags?.length > 0 && (
                <div className="tags">
                  {job.tags.map((tag, j) => <span key={j}>{tag}</span>)}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section id="education" ref={educationRef} className={`section section-reveal ${educationInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{t.nav.education}</h2>
        <ul className="education-list">
          {education.map((entry, i) => (
            <li key={i} className="education-item">
              <div className="education-header">
                {entry.logo && (
                  <img src={entry.logo} alt="" className="education-logo" onError={(e) => { e.target.style.display = 'none'; }} />
                )}
                <div className="education-header-text">
                  <h3>{entry.program}</h3>
                  <span className="education-institution">{entry.institution}</span>
                  <span className="education-period">{entry.period}</span>
                </div>
              </div>
              {Array.isArray(entry.description) ? (
                entry.description.map((p, k) => <p key={k} className="education-desc">{p}</p>)
              ) : (
                <p className="education-desc">{entry.description}</p>
              )}
              {entry.tags?.length > 0 && (
                <div className="tags">
                  {entry.tags.map((tag, j) => <span key={j}>{tag}</span>)}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Certifications */}
      <section id="certifications" ref={certificationsRef} className={`section section-reveal ${certificationsInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{t.nav.certifications}</h2>
        <ul className="certifications-list">
          {certifications.map((cert, i) => (
            <li key={i} className="certification-item">
              <a href={`/certifications/${cert.file}`} target="_blank" rel="noopener noreferrer" className="certification-link">
                <span className="certification-title">{cert.title}</span>
                <span className="certification-download" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section id="skills" ref={skillsRef} className={`section section-reveal ${skillsInView ? 'in-view' : ''}`}>
        <h2 className="section-title">{t.nav.skills}</h2>
        <div className="skills-groups">
          {skills.map(({ group, items }) => (
            <div key={group} className="skills-group">
              <h3 className="skills-group-title">{group}</h3>
              <ul className="skills-list">
                {items.map((skill) => (
                  <li key={skill} className="skill-pill">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section className="section section-meta">
        <div className="meta-grid">
          <div id="contact" ref={contactRef} className="connect-section">
            <h2 className="section-title">{t.connect}</h2>
            <div className="connect-links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="connect-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.638 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="connect-link" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
              </a>
            </div>
            <p className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
          {showScrollTop && (
            <button
              type="button"
              className="scroll-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={t.scrollTop}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
          )}
        </div>
      </section>

      {/* Footer bar */}
      <footer className="footer-bar">
        <span className="footer-icon" aria-hidden="true">◇</span>
        <p>{t.footer}</p>
        <span className="footer-icon" aria-hidden="true">◇</span>
      </footer>
    </div>
  )
}

export default App
