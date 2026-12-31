import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--card-solid)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[var(--accent)] backdrop-blur-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              style={{ backgroundColor: 'var(--avatar-bg)' }}
              className="relative aspect-[16/9] overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="project-art h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-solid)] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8 -mt-6 relative">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="theme-badge inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium">
                  {project.category}
                </span>
                {project.date && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-subtle)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {project.date}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)] mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.isPlaceholderLinks && (
                <p className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
                  Repository and demo URLs are editable placeholders inside{' '}
                  <code className="font-mono text-[var(--accent)]">src/data/projects.js</code>.
                </p>
              )}

              <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source</span>
                </a>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}

                <Link
                  to={`/projects/${project.id}`}
                  onClick={onClose}
                  className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:opacity-80 transition-opacity"
                >
                  <span>Full Project Page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
