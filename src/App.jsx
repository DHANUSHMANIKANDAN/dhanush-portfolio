import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { navLinks, profile } from './data/profile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Internships } from './components/Internships';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ProjectDetail } from './components/ProjectDetail';

function HomePage({ onDownloadResume, setActiveSection }) {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 140);
    return () => window.clearTimeout(timer);
  }, [location.state]);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <>
      <Hero onDownloadResume={onDownloadResume} />
      <About />
      <Skills />
      <Experience />
      <Internships />
      <Education />
      <Projects />
      <Services />
      <Contact />
    </>
  );
}

const pageTransition = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
};

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [themeFlashKey, setThemeFlashKey] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#080405' : '#f6f1e5');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeFlashKey((prev) => prev + 1);
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Directly downloads public/Dhanush_M_Resume.pdf and displays a confirmation toast.
  const handleDownloadResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = profile.resume.url;
    link.download = profile.resume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast(`Downloading ${profile.resume.fileName}`);
    window.setTimeout(() => setToast(null), 3000);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
        {/* Lightweight ambient 3D depth background */}
        <BackgroundEffects />

        {/* Subtle radial wash animation when toggling themes */}
        <AnimatePresence>
          {themeFlashKey > 0 && (
            <motion.div
              key={themeFlashKey}
              aria-hidden="true"
              initial={{ opacity: 0.45, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'radial-gradient(circle, var(--wash-color) 0%, transparent 65%)',
                transformOrigin: 'top right',
              }}
              className="pointer-events-none fixed inset-0 z-[90]"
            />
          )}
        </AnimatePresence>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={pageTransition.initial}
              animate={pageTransition.animate}
              exit={pageTransition.exit}
              transition={pageTransition.transition}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <HomePage
                      onDownloadResume={handleDownloadResume}
                      setActiveSection={setActiveSection}
                    />
                  }
                />
                <Route path="/projects/:id" element={<ProjectDetail />} />
                <Route
                  path="*"
                  element={
                    <HomePage
                      onDownloadResume={handleDownloadResume}
                      setActiveSection={setActiveSection}
                    />
                  }
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <BackToTop />

        {/* Download confirmation toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--card-solid)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] shadow-2xl"
            >
              <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
