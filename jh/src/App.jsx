import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')

  const projects = [
    {
      title: 'Lumina',
      category: 'Branding',
      color: 'linear-gradient(135deg, #e8ff63 0%, #b7ef43 100%)',
      number: '01',
    },
    {
      title: 'Orbit',
      category: 'Digital',
      color: 'linear-gradient(135deg, #b9a8ff 0%, #7662ea 100%)',
      number: '02',
    },
    {
      title: 'Forma',
      category: 'Product',
      color: 'linear-gradient(135deg, #ff9c75 0%, #ed6377 100%)',
      number: '03',
    },
  ]

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="Nexa home">
          <span className="brand-mark">N</span>
          <span>NEXA</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? 'navigation-open' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <a className="contact-button" href="mailto:hello@nexa.studio">
          Let's talk
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Independent creative studio</p>
            <h1 id="hero-title">
              We design brands
              <br />
              that <em>move</em> people.
            </h1>
            <div className="hero-bottom">
              <p>
                A small, senior team building distinctive identities,
                digital products, and experiences for ambitious brands.
              </p>
              <a className="round-button" href="#work" aria-label="View selected work">
                <span>View work</span>
                <b aria-hidden="true">↓</b>
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract studio artwork">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="hero-grid" />
            <div className="hero-type">N</div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Selected work</p>
              <h2 id="work-title">Ideas made visible.</h2>
            </div>
            <div className="filters" aria-label="Filter projects">
              {['All', 'Branding', 'Digital', 'Product'].map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? 'active' : ''}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-image" style={{ background: project.color }}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-monogram">{project.title.slice(0, 1)}</span>
                </div>
                <div className="project-meta">
                  <h3>{project.title}</h3>
                  <span>{project.category}</span>
                  <a href="#contact" aria-label={`View ${project.title} project`}>↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <p className="eyebrow light"><span /> What we do</p>
          <h2 id="services-title">From first thought to<br />final <em>impact.</em></h2>
          <div className="service-list">
            {[
              ['01', 'Strategy', 'Positioning, research, and a clear direction.'],
              ['02', 'Brand identity', 'Naming, visual systems, and brand guidelines.'],
              ['03', 'Digital design', 'Websites and products built around real people.'],
            ].map(([number, title, text]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <b aria-hidden="true">↗</b>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow"><span /> About us</p>
          <p className="about-copy">
            We believe good design is clear, useful, and full of character.
            We partner closely with teams that care about their work.
          </p>
        </section>
      </main>

      <footer id="contact">
        <div>
          <p>Have a project in mind?</p>
          <a href="mailto:hello@nexa.studio">hello@nexa.studio</a>
        </div>
        <span>© 2026 Nexa Studio</span>
      </footer>
    </div>
  )
}

export default App
