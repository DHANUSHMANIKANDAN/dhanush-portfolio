import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../data/profile';

function useTypewriter(words, typeSpeed = 72, deleteSpeed = 42, pauseMs = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;
    const currentWord = words[wordIndex % words.length];

    let timeout;
    if (!isDeleting && text === currentWord) {
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, prev.length - 1)
              : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => window.clearTimeout(timeout);
  }, [words, wordIndex, text, isDeleting, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}

export function Hero({ onDownloadResume }) {
  const typedRole = useTypewriter(profile.roles);
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  // Smooth mouse-following parallax values (disabled on touch devices)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawCubeX = useMotionValue(0);
  const rawCubeY = useMotionValue(0);

  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const cubeX = useSpring(rawCubeX, { stiffness: 90, damping: 18 });
  const cubeY = useSpring(rawCubeY, { stiffness: 90, damping: 18 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 18);
    rawY.set(ny * 14);
    rawCubeX.set(nx * -30);
    rawCubeY.set(ny * -24);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawCubeX.set(0);
    rawCubeY.set(0);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden"
    >
      {/* Minimal animated grid background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-animated [mask-image:radial-gradient(ellipse_78%_68%_at_50%_42%,#000_50%,transparent_100%)]" />
      <div
        aria-hidden="true"
        style={{ background: 'var(--blob-a)' }}
        className="pointer-events-none absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full blur-[110px] animate-drift-a"
      />
      <div
        aria-hidden="true"
        style={{ background: 'var(--blob-b)' }}
        className="pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full blur-[120px] animate-drift-b"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text column */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)] backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span
                  style={{ backgroundColor: 'var(--accent)' }}
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                />
                <span
                  style={{ backgroundColor: 'var(--accent)' }}
                  className="relative inline-flex rounded-full h-2 w-2"
                />
              </span>
              <span>{profile.availabilityLabel}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl md:text-[4.25rem] lg:text-[4.85rem] font-bold tracking-tight leading-[1.03] text-[var(--fg)]"
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient block sm:inline">
                {profile.name}
              </span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 flex items-center gap-2 min-h-[2.2rem] font-display text-xl sm:text-2xl md:text-[1.75rem] font-semibold text-[var(--fg)]"
            >
              <span className="text-[var(--accent)] font-mono text-lg sm:text-xl">&gt;</span>
              <span>{typedRole}</span>
              <span
                style={{ backgroundColor: 'var(--accent)' }}
                className="inline-block h-6 sm:h-7 w-[2.5px] animate-cursor"
                aria-hidden="true"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-2 font-mono text-xs sm:text-sm text-[var(--fg-subtle)]"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-5 max-w-xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-[var(--fg-subtle)]"
            >
              <MapPin className="w-4 h-4 text-[var(--accent)]" />
              <span>{profile.location}</span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('projects')}
                className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)] backdrop-blur-md px-5 py-3 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3 text-sm font-semibold text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46 }}
              className="mt-8 flex items-center gap-3"
            >
              <motion.a
                href={profile.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dhanush M.'s GitHub profile"
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={profile.social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dhanush M.'s LinkedIn profile"
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={`mailto:${profile.email}`}
                aria-label={`Send email to ${profile.email}`}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </motion.a>
              <span className="h-px w-10 bg-[var(--border-strong)] ml-1" aria-hidden="true" />
              <span className="font-mono text-xs text-[var(--fg-subtle)] truncate max-w-[220px] sm:max-w-none">
                {profile.email}
              </span>
            </motion.div>
          </div>

          {/* 3D Profile Column with Floating Developer Object */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft outer ambient glow */}
              <div
                aria-hidden="true"
                className="avatar-soft-glow pointer-events-none absolute -inset-10 rounded-full blur-2xl opacity-95"
              />

              {/* Subtle floating 3D glass developer cube (parallax) */}
              <motion.div
                aria-hidden="true"
                style={{ x: cubeX, y: cubeY }}
                className="hidden sm:block pointer-events-none absolute -top-5 -left-10 z-20"
              >
                <div className="animate-float-reverse cube-scene">
                  <div className="cube-3d">
                    <div className="cube-face cube-front">&lt;/&gt;</div>
                    <div className="cube-face cube-back">{'{ }'}</div>
                    <div className="cube-face cube-right">JS</div>
                    <div className="cube-face cube-left">PY</div>
                    <div className="cube-face cube-top">AI</div>
                    <div className="cube-face cube-bottom">UI</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating subtle geometric ring accent */}
              <motion.div
                aria-hidden="true"
                style={{ x: cubeX, y: parallaxY }}
                className="hidden sm:flex pointer-events-none absolute -right-7 top-16 z-20 glass-panel rounded-2xl px-3 py-2 items-center gap-2 shadow-xl animate-float-slow"
              >
                <span
                  style={{ backgroundColor: 'var(--accent)' }}
                  className="h-2 w-2 rounded-full"
                />
                <span className="font-mono text-[11px] font-semibold text-[var(--fg)]">
                  Full Stack · AI
                </span>
              </motion.div>

              {/* Portrait with mouse parallax + gentle float + animated gradient border */}
              <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="animate-float-slow relative"
              >
                <motion.div
                  whileHover={{ scale: 1.025 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="avatar-gradient-ring relative rounded-full p-[3.5px] shadow-2xl"
                >
                  <div className="rounded-full bg-[var(--bg)] p-[5px]">
                    <div className="relative h-[265px] w-[265px] sm:h-[325px] sm:w-[325px] lg:h-[365px] lg:w-[365px] overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                      <img
                        src={profile.avatar}
                        alt={profile.avatarAlt}
                        className="h-full w-full object-cover object-[48%_16%]"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Compact caption pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-panel -mt-5 relative z-20 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-mono shadow-lg"
              >
                <span className="font-semibold text-[var(--fg)]">React · Python · AI</span>
                <span className="h-3 w-px bg-[var(--border-strong)]" aria-hidden="true" />
                <span className="text-[var(--accent)] font-semibold">B.Tech 2025</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
