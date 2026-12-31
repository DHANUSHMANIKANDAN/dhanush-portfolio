import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { navLinks, profile } from '../data/profile';

export function Navbar({ theme, onToggleTheme, activeSection, onDownloadResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--border)] shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Animated scroll progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, backgroundImage: 'var(--scroll-bar)' }}
        className="h-[2.5px] w-full origin-left shadow-sm"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg btn-primary font-semibold"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Brand Name (DM logo removed) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group inline-flex items-center shrink-0 py-1"
          aria-label="Dhanush M. — Home"
        >
          <span className="font-display text-xl sm:text-[1.35rem] font-bold tracking-tight text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)]">
            {profile.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--card)] backdrop-blur-md px-1.5 py-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === '/' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 text-[0.82rem] font-medium rounded-full transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--pill-fg)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ backgroundImage: 'var(--pill-bg)' }}
                    className="absolute inset-0 rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to Gold & Black light mode'
                : 'Switch to Red & White dark mode'
            }
            title={
              theme === 'dark'
                ? 'Gold & Black (Light Mode)'
                : 'Red & White (Dark Mode)'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Sun className="w-4 h-4 text-red-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Moon className="w-4 h-4 text-[#8b5e00]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-1.5">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === '/' && activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.025 }}
                    onClick={(e) => handleNavClick(e, link.id)}
                    style={isActive ? { backgroundImage: 'var(--pill-bg)', color: 'var(--pill-fg)' } : undefined}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'shadow-sm'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDownloadResume();
                }}
                className="btn-primary col-span-2 mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
