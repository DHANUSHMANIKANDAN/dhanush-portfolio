import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '../data/profile';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg-elevated)]/65 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand (DM logo removed) */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="group inline-flex items-center"
              aria-label="Dhanush M. — Home"
            >
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {profile.name}
              </span>
            </a>
            <p className="text-sm text-[var(--fg-muted)] max-w-sm leading-relaxed">
              {profile.tagline}
            </p>
            <p className="font-mono text-xs text-[var(--fg-subtle)]">
              {profile.location}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-subtle)] mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-subtle)] mb-3">
              Connect
            </h3>
            <div className="flex items-center gap-2.5">
              <motion.a
                href={profile.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dhanush M.'s GitHub profile"
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={profile.social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dhanush M.'s LinkedIn profile"
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={`mailto:${profile.email}`}
                aria-label={`Send email to ${profile.email}`}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--fg-subtle)]">
          <p>
            &copy; {new Date().getFullYear()} {profile.name} All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
