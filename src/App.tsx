import { useState } from 'react';
import './App.css';

const skills = [
  { title: 'Programming', items: ['Python', 'C++', 'JavaScript'] },
  { title: 'Data & Analytics', items: ['Data Analysis', 'Pandas', 'NumPy', 'SQL'] },
  { title: 'AI & Machine Learning', items: ['Machine Learning', 'Data Science', 'AI Fundamentals'] },
  { title: 'Web Development', items: ['HTML', 'CSS', 'React', 'Vite'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/amanjeetkumarjha', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amanjeet-jha-a994b2301', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/amanjeetjhaa/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1A9ewTQAAJ/', icon: 'facebook' },
  { label: 'WhatsApp', href: 'https://wa.me/918235710365', icon: 'whatsapp' },
  { label: 'Email', href: 'mailto:amanjeetjha34@gmail.com', icon: 'email' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Amanjeet home">
          <span className="brand-mark">A</span>
          <span>AMANJEET<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES</p>
            <h1>Hi, I'm <span>Amanjeet</span><br />Kumar Jha.</h1>
            <h2>Data Analyst <span className="role-divider">|</span> AI/ML Enthusiast</h2>
            <p className="hero-description">
              I’m a B.Tech student building my skills in Python, data analytics and
              machine learning. I enjoy turning raw information into useful insights
              and learning how technology solves real problems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let’s connect <span>↗</span></a>
              <a className="button button-ghost" href="#about">More about me <span>↓</span></a>
            </div>
            <div className="hero-socials" aria-label="Social links">
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} title={social.label}>
                  {social.icon === 'email' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" /></svg>
                  ) : (
                    <img src={`https://cdn.simpleicons.org/${social.icon}`} alt="" />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Decorative data analytics illustration">
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="data-card">
              <div className="card-topline"><span>DATA / INSIGHTS</span><span className="live-indicator">● LIVE</span></div>
              <div className="chart-heading">Turning data into<br /><strong>better decisions.</strong></div>
              <div className="chart-bars" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
              </div>
              <div className="chart-bottom"><span>LEARN</span><span>ANALYZE</span><span>BUILD</span></div>
            </div>
            <div className="floating-chip chip-python"><span>Py</span> Python</div>
            <div className="floating-chip chip-ai"><span>✳</span> AI / ML</div>
            <div className="visual-caption">CURIOUS MIND. DATA-DRIVEN THINKING.</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-grid">
            <h2 className="section-title">Learning today.<br /><span>Building for tomorrow.</span></h2>
            <div className="about-copy">
              <p>
                I’m Amanjeet Kumar Jha, a B.Tech student interested in data analytics,
                data science and artificial intelligence. I’m currently strengthening
                my foundations in Python, programming and analytical thinking.
              </p>
              <p>
                My focus is on learning by doing: understanding concepts, practicing
                with tools and building projects that solve practical problems. I’m
                looking for opportunities to learn from real-world work and grow as an analyst.
              </p>
              <a className="text-link" href="mailto:amanjeetjha34@gmail.com">Get in touch <span>↗</span></a>
            </div>
          </div>
          <div className="principles">
            <div><span>01</span><strong>Curiosity</strong><p>Ask better questions and keep learning.</p></div>
            <div><span>02</span><strong>Consistency</strong><p>Build strong fundamentals through practice.</p></div>
            <div><span>03</span><strong>Problem solving</strong><p>Use technology to make work more useful.</p></div>
          </div>
        </section>

        <section className="content-section skills-section section-wrap" id="skills">
          <div className="section-kicker">02 / SKILLS & TOOLKIT</div>
          <div className="skills-heading">
            <h2 className="section-title">Tools I’m learning<br /><span>and working with.</span></h2>
            <p className="section-intro">A growing toolkit focused on analytics, programming and modern web technologies.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-number">0{index + 1}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
          <p className="skills-note">This list reflects my current learning and practice; I’m continuously improving it.</p>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-kicker">03 / CONTACT</div>
          <div className="contact-panel">
            <div>
              <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
              <h2>Let’s make<br /><span>something useful.</span></h2>
              <p className="contact-description">I’m open to connecting with people, discussing ideas and exploring learning or entry-level opportunities in data and technology.</p>
            </div>
            <div className="contact-links">
              <a className="email-link" href="mailto:amanjeetjha34@gmail.com">amanjeetjha34@gmail.com <span>↗</span></a>
              {socials.map((social) => (
                <a key={social.label} href={social.href} target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                  <span className="contact-social-name">
                    {social.icon === 'email' ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" /></svg>
                    ) : (
                      <img src={`https://cdn.simpleicons.org/${social.icon}`} alt="" />
                    )}
                    {social.label}
                  </span>
                  <span className="contact-social-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>AMANJEET<span className="brand-dot">.</span></span></a>
        <p>Designed & built by Amanjeet Kumar Jha</p>
        <div className="footer-socials" aria-label="Connect with me">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={social.label} title={social.label}>
              {social.icon === 'email' ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" /></svg>
              ) : (
                <img src={`https://cdn.simpleicons.org/${social.icon}`} alt="" />
              )}
            </a>
          ))}
        </div>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
