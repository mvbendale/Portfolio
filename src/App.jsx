/**
 * App.jsx — Root component for Mayur Bendale's Portfolio
 * Single-page scroll architecture with all sections rendered inline.
 * No routing needed; navbar uses smooth-scroll anchor links.
 */
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import './App.css';

// Section Components
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ScrollProgress from './components/ScrollProgress';

function App() {
  // ── Dark / Light Mode ──────────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true; // default dark
  });

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      html.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <>
      {/* ── Scroll Progress Bar ──────────────────────── */}
      <ScrollProgress />
      <Helmet>
        <title>Mayur Bendale | MERN Stack Developer & CS Student</title>
        <meta name="description" content="Portfolio of Mayur Bendale — Third-year CS student at PCCOE&R, MERN Stack Developer building scalable, user-focused digital solutions." />
      </Helmet>

      {/* ── Sticky Navbar ───────────────────────────── */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* ── Main Content ─────────────────────────────── */}
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Education />
        <div className="section-divider" />
        <Resume />
        <div className="section-divider" />
        <Contact />
      </main>

      {/* ── Footer ───────────────────────────────────── */}
      <Footer />

      {/* ── Back To Top Button ───────────────────────── */}
      <BackToTop />
    </>
  );
}

export default App;
