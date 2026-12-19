
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

function App() {
  const [started, setStarted] = useState(false)

  return (
    <main className="cinematic-app">
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.section
            className="intro-screen"
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
          >
            <div className="red-glow" />

            <motion.p
              className="intro-label"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              WELCOME TO MY WORLD
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              AMANJEET
              <span> KUMAR JHA</span>
            </motion.h1>

            <motion.p
              className="intro-role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              DATA ANALYST · AI/ML ENTHUSIAST
            </motion.p>

            <motion.button
              className="enter-button"
              onClick={() => setStarted(true)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
            >
              ENTER MY WORLD <span>→</span>
            </motion.button>

            <p className="intro-footer">SCROLL LESS. EXPLORE MORE.</p>
          </motion.section>
        ) : (
          <motion.section
            className="home-screen"
            key="home"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <nav className="top-nav">
              <div className="nav-logo">AJ<span>.</span></div>
              <div className="nav-links">
                <a href="#home">HOME</a>
                <a href="#about">ABOUT</a>
                <a href="#skills">SKILLS</a>
                <a href="#contact">CONTACT</a>
              </div>
            </nav>

            <section className="hero-section" id="home">
              <div className="hero-content">
                <p className="hero-label">HELLO, I'M</p>
                <h2>AMANJEET<br /><span>KUMAR JHA</span></h2>
                <h3>DATA ANALYST | AI/ML ENTHUSIAST</h3>
                <p className="hero-description">
                  A B.Tech student exploring technology, programming,
                  data analytics and artificial intelligence.
                </p>
                <a className="contact-button" href="#contact">
                  LET'S CONNECT →
                </a>
              </div>

              <div className="hero-image">
                <img src="/profile.jpg" alt="Amanjeet Kumar Jha" />
              </div>
            </section>

            <section className="content-section" id="about">
              <p className="section-label">01 / ABOUT ME</p>
              <h2>Curious Mind. <span>Creative Thinking.</span></h2>
              <p>
                I am a B.Tech student building my skills in Python,
                data analytics, AI and machine learning. I believe
                in learning by building practical projects.
              </p>
            </section>

            <section className="content-section" id="skills">
              <p className="section-label">02 / MY SKILLS</p>
              <h2>Things I'm <span>Learning.</span></h2>
              <div className="skill-list">
                <span>Python</span>
                <span>Data Analytics</span>
                <span>Machine Learning</span>
                <span>Artificial Intelligence</span>
                <span>HTML & CSS</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>Git & GitHub</span>
              </div>
            </section>

            <section className="content-section" id="contact">
              <p className="section-label">03 / CONTACT</p>
              <h2>Let's Build <span>Something.</span></h2>
              <div className="contact-links">
                <a href="mailto:amanjeetjha34@gmail.com">EMAIL</a>
                <a href="https://github.com/amanjeetkumarjha" target="_blank" rel="noreferrer">GITHUB</a>
                <a href="https://www.linkedin.com/in/amanjeet-jha-a994b2301" target="_blank" rel="noreferrer">LINKEDIN</a>
                <a href="https://www.instagram.com/amanjeetjhaa/" target="_blank" rel="noreferrer">INSTAGRAM</a>
                <a href="https://wa.me/918235710365" target="_blank" rel="noreferrer">WHATSAPP</a>
              </div>
            </section>

            <footer className="site-footer">
              © 2026 AMANJEET KUMAR JHA · BUILT WITH PASSION
            </footer>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
