import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Calendar, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { ProjectModal } from './ProjectModal';
import { TiltCard3D } from './TiltCard3D';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected work in"
          highlight="web, backend & AI"
          description="Applications built with React, Python, FastAPI, Django, Flask, machine learning, NLP, and OpenCV."
        />

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--pill-fg)]'
                    : 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent-border)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ backgroundImage: 'var(--pill-bg)' }}
                    className="absolute inset-0 rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Project Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={activeCategory === 'All' && index === 0 ? 'lg:col-span-2' : ''}
              >
                <TiltCard3D maxTilt={5.5} className="rounded-3xl">
                  <article className="group glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col h-full">
                {/* Cover image */}
                <div
                  style={{ backgroundColor: 'var(--avatar-bg)' }}
                  className="relative overflow-hidden aspect-[16/9]"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="project-art h-full w-full object-cover group-hover:scale-105"
                  />
                  <div
                    style={{ backgroundImage: 'var(--image-tint)' }}
                    className="absolute inset-0 pointer-events-none"
                  />

                  <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-3 py-1 font-mono text-[11px] font-medium text-white">
                    {project.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Quick view ${project.title}`}
                    className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md text-white hover:border-[var(--accent)] hover:scale-105 transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    {project.date && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-subtle)]">
                        <Calendar className="w-3 h-3 text-[var(--accent)]" />
                        {project.date}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm text-[var(--fg-muted)] leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--fg-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto pt-5">
                    <div className="pt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)]">
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>

                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="theme-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold hover:brightness-110 transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--fg-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                          >
                            <span>Quick View</span>
                          </button>
                        )}
                      </div>

                      <Link
                        to={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:opacity-80 transition-opacity"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick View Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
