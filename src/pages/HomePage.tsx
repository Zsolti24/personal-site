import type { CSSProperties, FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import './HomePage.css'

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function usePageMotion() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0

    const updatePointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5
        const y = event.clientY / window.innerHeight - 0.5

        root.style.setProperty('--pointer-x', x.toFixed(4))
        root.style.setProperty('--pointer-y', y.toFixed(4))
      })
    }

    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = maxScroll <= 0 ? 0 : window.scrollY / maxScroll

      root.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    window.addEventListener('pointermove', updatePointer)
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    updateScroll()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', updatePointer)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.18 },
    )

    revealItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])
}

export function HomePage() {
  const [status, setStatus] = useState('Available for selected projects.')

  usePageMotion()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('Message prepared. Connect a backend to send it.')
  }

  return (
    <div className="portfolio-page">
      <div className="liquid-background" aria-hidden="true">
        <div className="liquid-sheet liquid-sheet-one" />
        <div className="liquid-sheet liquid-sheet-two" />
        <div className="liquid-sheet liquid-sheet-three" />
      </div>

      <header className="site-header">
        <a className="brand" href="#hero" aria-label={`${portfolio.name} home`}>
          <span className="brand-glyph" />
          <span>{portfolio.name}</span>
        </a>
        <nav aria-label="Primary navigation">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="hero-copy" data-reveal>
            <h1>
              From ideas to digital experiences.
            </h1>
            <p className="hero-role">
              {portfolio.name} / {portfolio.role}
            </p>
            <p className="hero-text">{portfolio.intro}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                View Projects
              </a>
              <a className="glass-button" href="#contact">
                Start a Build
              </a>
            </div>
          </div>

          <div className="portrait-stage" data-reveal>
            <div className="portrait-shell">
              <img src={portfolio.portrait} alt={`${portfolio.name} portrait`} />
              <div className="portrait-shine" aria-hidden="true" />
            </div>
            <div className="floating-note note-top">
              <strong>01</strong>
              <span>Develop to impress</span>
            </div>
            <div className="floating-note note-bottom">
              <strong>02</strong>
              <span>Engineered for Growth</span>
            </div>
          </div>

          <div className="hero-stats" aria-label="Highlights">
            {portfolio.stats.map((stat) => (
              <article key={stat.label} data-reveal>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="content-section about-section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">About</p>
            <h2>Minimal on the surface. Deeply engineered underneath.</h2>
          </div>
          <div className="about-grid">
            <article className="glass-panel lead-panel" data-reveal>
              <p>
                I create web experiences that feel polished from the first frame:
                clear structure, expressive motion, fast interfaces, and code that
                can grow with the product.
              </p>
            </article>
            {portfolio.values.map((value, index) => (
              <article
                key={value}
                className="value-panel"
                data-reveal
                style={{ '--delay': `${index * 90}ms` } as CSSProperties}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section skills-section">
          <div className="section-heading center" data-reveal>
            <p className="eyebrow">Skills</p>
            <h2>Tools arranged for fast, confident product building.</h2>
          </div>
          <div className="skill-marquee" data-reveal>
            <div className="skill-track">
              {[...portfolio.skills, ...portfolio.skills].map((skill, index) => (
                <span key={`${skill}-${index}`}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="skill-grid">
            {portfolio.skills.map((skill, index) => (
              <article
                key={skill}
                className="skill-card"
                data-reveal
                style={{ '--delay': `${index * 55}ms` } as CSSProperties}
              >
                <span>{skill.slice(0, 2)}</span>
                <strong>{skill}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="content-section projects-section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Projects</p>
            <h2>Selected work with glass, rhythm, and product clarity.</h2>
          </div>
          <div className="project-grid">
            {portfolio.projects.map((project, index) => (
              <article
                key={project.title}
                className="project-card"
                data-reveal
                style={{ '--delay': `${index * 120}ms` } as CSSProperties}
              >
                <p>{project.type}</p>
                <h3>{project.title}</h3>
                <span className="project-line" />
                <div>{project.description}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section experience-section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Experience</p>
            <h2>A bright path from idea to finished product.</h2>
          </div>
          <div className="timeline">
            {portfolio.experience.map((item) => (
              <article key={`${item.period}-${item.title}`} data-reveal>
                <time>{item.period}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="section-heading center" data-reveal>
            <p className="eyebrow">Contact</p>
            <h2>Let us make something people remember.</h2>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder={portfolio.email} required />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me what you want to build."
                required
              />
            </label>
            <button type="submit">Send Message</button>
            <p role="status">{status}</p>
          </form>
        </section>
      </main>
    </div>
  )
}
