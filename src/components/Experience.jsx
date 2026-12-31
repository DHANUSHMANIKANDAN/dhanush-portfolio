import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { workExperience } from '../data/experience';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

export function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Industry roles &"
          highlight="hands-on impact"
          description="Practical experience building responsive React interfaces and supporting technical operations."
        />

        <div ref={timelineRef} className="relative max-w-4xl">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[1.5px] bg-[var(--border)]"
          />
          {/* Scroll-animated glowing progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, backgroundImage: 'var(--timeline-grad)' }}
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[2px] origin-top"
          />

          <div className="space-y-8">
            {workExperience.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Glowing timeline indicator */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="timeline-node absolute left-0 top-1.5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--card-solid)] text-[var(--accent)]"
                >
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.span>

                <TiltCard3D maxTilt={4.5} className="rounded-3xl">
                  <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="theme-badge inline-flex items-center rounded-full px-3 py-0.5 font-mono text-[11px] font-medium mb-2.5">
                          {item.type}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg)]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-semibold text-[var(--accent)]">
                          {item.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="font-mono text-xs text-[var(--fg-subtle)]">
                          0{index + 1}
                        </span>
                        {item.duration && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
                            <Calendar className="w-3 h-3 text-[var(--accent)]" />
                            <span>{item.duration}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm sm:text-[0.95rem] text-[var(--fg-muted)] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
                      {item.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--fg-muted)] border border-[var(--border)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
