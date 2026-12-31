import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { projects } from '../data/projects';

export function ProjectDetail() {
  const { id } = useParams();
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!project) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-20">
        <div className="glass-panel rounded-3xl p-8 max-w-md text-center">
          <h1 className="font-display text-2xl font-bold text-[var(--fg)]">
            Project not found
          </h1>
          <p className="mt-3 text-sm text-[var(--fg-muted)]">
            The project link you followed does not match any featured entry.
          </p>
          <Link
            to="/"
            className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="relative pt-28 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_55%_at_50%_15%,#000_40%,transparent_100%)]" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="theme-badge inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-medium">
              {project.category}
            </span>
            {project.date && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-subtle)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                {project.date}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--fg)]">
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[var(--fg-muted)] max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ backgroundColor: 'var(--avatar-bg)' }}
          className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-2xl"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            className="project-art w-full aspect-[16/9] object-cover"
          />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-5">
              Implementation Highlights
            </h2>
            <ul className="space-y-3.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.98rem] text-[var(--fg-muted)] leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-lg font-bold text-[var(--fg)] mb-4">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.isPlaceholderLinks && (
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4 text-xs leading-relaxed text-[var(--fg-muted)]">
                Placeholder URLs are active for this project. Update{' '}
                <code className="font-mono text-[var(--accent)]">githubUrl</code> and{' '}
                <code className="font-mono text-[var(--accent)]">demoUrl</code> in{' '}
                <code className="font-mono text-[var(--accent)]">src/data/projects.js</code>.
              </div>
            )}
          </aside>
        </div>

        {nextProject && (
          <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
              Next Project
            </span>
            <Link
              to={`/projects/${nextProject.id}`}
              className="group inline-flex items-center gap-2 font-display text-lg font-bold text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
