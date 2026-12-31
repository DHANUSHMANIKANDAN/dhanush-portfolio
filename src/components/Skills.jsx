import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  Monitor,
  Server,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';
import { TiltCard3D } from './TiltCard3D';

const categoryIcons = {
  MonitorCode: Monitor,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

const featuredTechIcons = [
  { label: 'React', icon: 'react' },
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'Python', icon: 'python' },
  { label: 'HTML', icon: 'html5' },
  { label: 'CSS', icon: 'css3' },
  { label: 'Tailwind CSS', icon: 'tailwind' },
  { label: 'Flask', icon: 'flask' },
  { label: 'Django', icon: 'django' },
  { label: 'SQL', icon: 'mysql' },
  { label: 'Git', icon: 'git' },
  { label: 'GitHub', icon: 'github' },
];

export function Skills() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools & technologies"
          highlight="I build with"
          description="Grouped by layer across frontend interfaces, Python backends, relational databases, and machine learning."
        />

        {/* Subtle 3D Floating Featured Tech Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3"
          aria-label="Core technology stack icons"
        >
          {featuredTechIcons.map((tech, idx) => (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={idx % 2 === 0 ? 'animate-float-slow' : 'animate-float-reverse'}
              style={{ animationDelay: `${(idx % 5) * 0.35}s` }}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="glass-panel glass-panel-hover rounded-2xl p-3 flex flex-col items-center justify-center gap-2 text-center h-full"
              >
                <TechIcon name={tech.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                <span className="font-mono text-[10px] font-medium text-[var(--fg-muted)] leading-none">
                  {tech.label.replace('Tailwind CSS', 'Tailwind')}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedId === 'all'
                ? 'text-[var(--pill-fg)]'
                : 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent-border)]'
            }`}
          >
            {selectedId === 'all' && (
              <motion.span
                layoutId="skillsFilterPill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                style={{ backgroundImage: 'var(--pill-bg)' }}
                className="absolute inset-0 rounded-full shadow-sm"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {skillCategories.map((category) => {
            const isActive = selectedId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(category.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--pill-fg)]'
                    : 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent-border)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ backgroundImage: 'var(--pill-bg)' }}
                    className="absolute inset-0 rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  {category.title
                    .replace(' Development', '')
                    .replace(' and Machine Learning', ' & ML')
                    .replace(' and Technologies', '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Switching 3D Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedId}
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`grid gap-5 ${
              selectedId === 'all'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
                : 'grid-cols-1 max-w-4xl'
            }`}
          >
            {visibleCategories.map((category, catIdx) => {
              const Icon = categoryIcons[category.icon] || Monitor;
              const isSecondary = category.accent === 'secondary';
              const isTopRow =
                selectedId === 'all' &&
                (category.id === 'frontend' || category.id === 'backend');
              const colSpanClass =
                selectedId !== 'all'
                  ? ''
                  : isTopRow
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.48, delay: catIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={colSpanClass}
                >
                  <TiltCard3D maxTilt={5} className="rounded-3xl">
                    <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col h-full">
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                              isSecondary ? 'icon-box-secondary' : 'icon-box-primary'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-bold text-[var(--fg)] leading-tight">
                              {category.title}
                            </h3>
                            <p className="text-xs text-[var(--fg-subtle)] mt-0.5">
                              {category.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 mt-auto">
                        {category.skills.map((skill, idx) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.92 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.22) }}
                            whileHover={{ y: -2.5, scale: 1.04 }}
                            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-3 py-2 text-xs sm:text-[0.82rem] font-medium text-[var(--fg)] shadow-sm hover:border-[var(--accent-border)] transition-colors"
                          >
                            <TechIcon name={skill.icon} className="w-4 h-4 shrink-0" />
                            <span>{skill.name}</span>
                            {skill.status && (
                              <span className="theme-badge rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium">
                                {skill.status}
                              </span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
