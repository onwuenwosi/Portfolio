import { useEffect, useRef, useState } from 'react'
import content from './content.json'

// Site content is edited from the admin page (/admin) or directly in src/content.json
const {
  profile,
  about = [],
  stats = [],
  skills = [],
  projects = [],
  experience = [],
  education = [],
  certifications = [],
} = content
import './App.css'

const NAV = [
  { id: 'about', label: 'About' },
  experience.length > 0 && { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  projects.length > 0 && { id: 'projects', label: 'Projects' },
  education.length + certifications.length > 0 && { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
].filter(Boolean)

// "02 — Experience" etc., numbered by position in NAV
const kicker = (id) => {
  const i = NAV.findIndex((n) => n.id === id)
  return `${String(i + 1).padStart(2, '0')} — ${NAV[i].label}`
}

function Icon({ name }) {
  const paths = {
    arrow: <path d="M7 17 17 7M8 7h9v9" />,
    github: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || null
    } catch {
      return null
    }
  })
  useEffect(() => {
    const root = document.documentElement
    if (theme) root.dataset.theme = theme
    else delete root.dataset.theme
    try {
      if (theme) localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])
  const isDark = () =>
    theme ? theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  return [isDark, () => setTheme(isDark() ? 'light' : 'dark')]
}

function Header() {
  const [open, setOpen] = useState(false)
  const [isDark, toggle] = useTheme()

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <span className="monogram">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={toggle}
            aria-label="Toggle colour theme"
          >
            <Icon name={isDark() ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        {profile.available && (
          <p className="badge">
            <span className="dot" /> Open to opportunities
          </p>
        )}
        <p className="eyebrow">
          {profile.role}
          {profile.location && ` · ${profile.location}`}
        </p>
        <h1>
          Hi, I'm {profile.name.split(' ')[0]}.<br />
          <span className="muted">{profile.headline}</span>
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="cta">
          <a className="btn btn-primary" href="#projects">
            See my work
          </a>
          {profile.email ? (
            <a className="btn" href={`mailto:${profile.email}`}>
              <Icon name="mail" /> Get in touch
            </a>
          ) : (
            <a className="btn" href="#contact">
              Get in touch
            </a>
          )}
          {profile.resumeUrl && (
            <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Résumé <Icon name="arrow" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

function Section({ id, kicker, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" kicker={kicker('about')} title="A little about me">
      <div className="about-grid">
        <div className="prose">
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" kicker={kicker('skills')} title="What I work with">
      <div className="skills-grid">
        {skills.map((g) => (
          <div className="card" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProjectLinks({ p }) {
  if (!p.live && !p.repo) return null
  return (
    <div className="project-links">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer">
          Live site <Icon name="arrow" />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer">
          <Icon name="github" /> Code
        </a>
      )}
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (project && d && !d.open) d.showModal()
  }, [project])

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <div className="dialog-body">
          <div className="dialog-head">
            <div>
              <span className="tag">{project.tag}</span>
              <h3 id="project-dialog-title">{project.title}</h3>
            </div>
            <button className="icon-btn" onClick={() => ref.current.close()} aria-label="Close">
              <Icon name="close" />
            </button>
          </div>
          <p className="dialog-summary">{project.summary}</p>
          {(project.description || []).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {project.features?.length > 0 && (
            <>
              <h4>Key features</h4>
              <ul className="feature-list">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </>
          )}
          {project.stack?.length > 0 && (
            <>
              <h4>Built with</h4>
              <ul className="chips">
                {project.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          )}
          <ProjectLinks p={project} />
        </div>
      )}
    </dialog>
  )
}

function Projects() {
  const [open, setOpen] = useState(null)

  return (
    <Section id="projects" kicker={kicker('projects')} title="Things I've built">
      <div className="projects-grid">
        {projects.map((p) => (
          <article className={`card project ${p.featured ? 'featured' : ''}`} key={p.title}>
            <div className="project-top">
              <span className="tag">{p.tag}</span>
              {p.featured && <span className="tag tag-accent">Featured</span>}
            </div>
            <h3>
              <button className="project-open" onClick={() => setOpen(p)}>
                {p.title}
              </button>
            </h3>
            <p>{p.summary}</p>
            <ul className="stack">
              {(p.stack || []).slice(0, 5).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <span className="project-more">
              View details <Icon name="arrow" />
            </span>
          </article>
        ))}
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" kicker={kicker('experience')} title="Where I've worked">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.company}>
            <div className="timeline-head">
              <h3>
                {e.role} <span className="muted">· {e.company}</span>
              </h3>
              {e.period && <span className="period">{e.period}</span>}
            </div>
            <ul>
              {e.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" kicker={kicker('education')} title="Education & certifications">
      <div className="edu-grid">
        <div>
          <h3 className="sub">Education</h3>
          <ul className="edu-list">
            {education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>{e.place}</span>
                <span className="period">{e.period}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="sub">Certifications</h3>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c.title}>
                <span className="cert-title">{c.title}</span>
                <span className="period">
                  {c.issuer} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" kicker={kicker('contact')} title="Let's build something">
      <div className="contact card">
        <p className="lead">
          I'm open to backend and full-stack roles, freelance projects and collaborations —
          especially in healthcare tech. Email is the quickest way to reach me.
        </p>
        <div className="cta">
          {profile.email && (
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" /> {profile.email}
            </a>
          )}
          {profile.socials.map((s) => (
            <a
              key={s.label}
              className={`btn ${profile.email ? '' : 'btn-primary'}`}
              href={s.url}
              target="_blank"
              rel="noreferrer"
            >
              {s.label === 'GitHub' && <Icon name="github" />} {s.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        {experience.length > 0 && <Experience />}
        <Skills />
        {projects.length > 0 && <Projects />}
        {education.length + certifications.length > 0 && <Education />}
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name} · Built with React &amp; Vite
        </div>
      </footer>
    </>
  )
}
