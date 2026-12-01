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
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [lang, setLang] = useState(getInitialLanguage)
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const projectCardRefs = useRef([])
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
    const duration = 5000 // ms – very slow, relaxed scroll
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

  const handleProjectKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = projectCardRefs.current[index + 1]
      if (next) next.focus()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev = projectCardRefs.current[index - 1]
      if (prev) prev.focus()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      const proj = projects[index]
      const url = proj.liveUrl || proj.link
      if (url) window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const nameSlug = profile.name.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="site-wrap">
      {/* Header */}
      <header className="site-header">
        <div className="header-left">
          <a href="#" className="site-name" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>{profile.name.toUpperCase()}</a>
          <button type="button" className="nav-toggle" onClick={() => setNavOpen(!navOpen)} aria-expanded={navOpen} aria-label={t.toggleMenu}>
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
          </button>
        </div>
        <nav className={`site-nav ${navOpen ? 'open' : ''}`}>
          <a href="#about" onClick={handleNavClick}>{t.nav.about}</a>
          <a href="#experience" onClick={handleNavClick}>{t.nav.experience}</a>
          <a href="#education" onClick={handleNavClick}>{t.nav.education}</a>
          <a href="#projects" onClick={handleNavClick}>{t.nav.projects}</a>
          <a href="#certifications" onClick={handleNavClick}>{t.nav.certifications}</a>
          <a href="#skills" onClick={handleNavClick}>{t.nav.skills}</a>
          <a href="#contact" onClick={handleNavClick}>{t.nav.contact}</a>
        </nav>
        <div className="header-right">
          <span className="code-icon" aria-hidden="true">&lt;/&gt;</span>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(l => l === 'en' ? 'de' : 'en')}
            aria-label={t.switchLanguage}
            title={t.switchLanguage}
          >
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
            <span className="lang-sep" aria-hidden="true">/</span>
            <span className={lang === 'de' ? 'active' : ''}>DE</span>
          </button>
          <button type="button" className="theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} aria-label={t.toggleTheme} title={t.toggleThemeTitle}>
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
              <img src={profile.image} alt="" className="hero-photo" />
            </div>
          )}
          <div className="hero-terminal-content">
          <div className="terminal-block">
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
            <a href={profile.cvUrl} className="btn btn-primary" download>{t.downloadCv}</a>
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
            <article
              key={i}
              ref={(el) => { projectCardRefs.current[i] = el }}
              className="project-card"
              tabIndex={0}
              role="button"
              aria-label={t.projectAria(proj.title)}
              onKeyDown={(e) => handleProjectKeyDown(e, i)}
            >
              <div className="project-card-image">
                <div className="project-card-placeholder" />
                {proj.image && (
                  <img
                    src={proj.image}
                    alt=""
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
                  <a href={proj.link} target="_blank" rel="noopener noreferrer">{t.code}</a>
                  {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer">{t.live}</a>}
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
        <div className="skills-rows">
          {[0, 1].map((rowIndex) => {
            const perRow = Math.ceil(skills.length / 2);
            const rowSkills = skills.slice(rowIndex * perRow, (rowIndex + 1) * perRow);
            const direction = rowIndex % 2 === 0 ? 'left' : 'right';
            return (
              <div key={rowIndex} className="skills-row" aria-hidden="true">
                <div className={`skills-row-track skills-row-track--${direction}`}>
                  {[...rowSkills, ...rowSkills].map((skill, i) => (
                    <span key={i} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connect */}
      <section className="section section-meta">
        <div className="meta-grid">
          <div id="contact" ref={contactRef} className="connect-section">
            <h2 className="section-title">{t.connect}</h2>
            <div className="connect-links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="connect-link" aria-label="LinkedIn">in</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="connect-link" aria-label="GitHub">gh</a>
            </div>
            {profile.phone && (
              <p className="contact-line">
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </p>
            )}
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
