import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, BadgeCheck, Calendar, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/experience';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

export function Education() {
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
    <section id="education" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Certifications"
          title="Academic"
          highlight="background"
          description="Formal engineering education in artificial intelligence, machine learning, and computer science."
        />

        <div ref={timelineRef} className="relative max-w-4xl">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[1.5px] bg-[var(--border)]"
          />
          {/* Scroll-animated glowing rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, backgroundImage: 'var(--timeline-grad)' }}
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[2px] origin-top"
          />

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-14 sm:pl-16"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="timeline-node absolute left-0 top-1.5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--card-solid)] text-[var(--accent)]"
                >
                  {index === 0 ? (
                    <GraduationCap className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </motion.span>

                <TiltCard3D maxTilt={4.5} className="rounded-3xl">
                  <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-0.5 font-mono text-[11px] font-medium text-[var(--fg-muted)] mb-2.5">
                          {edu.badge}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg)]">
                          {edu.degree}
                        </h3>
                        {edu.specialization && (
                          <p className="mt-1 text-base font-semibold text-gradient">
                            {edu.specialization}
                          </p>
                        )}
                        <p className="mt-2 text-sm sm:text-base text-[var(--fg-muted)]">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2">
                        {edu.year && (
                          <span className="theme-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{edu.year}</span>
                          </span>
                        )}
                        {edu.score && (
                          <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--fg)]">
                            {edu.score}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}

            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: -24, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: (education.length + idx) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 sm:pl-16"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (education.length + idx) * 0.1 }}
                  className="timeline-node absolute left-0 top-1.5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--card-solid)] text-[var(--accent)]"
                >
                  <BadgeCheck className="w-5 h-5" />
                </motion.span>

                <TiltCard3D maxTilt={4.5} className="rounded-3xl">
                  <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="theme-badge inline-flex items-center rounded-full px-3 py-0.5 font-mono text-[11px] font-medium mb-2.5">
                          Certification
                        </span>
                        <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                          {cert.issuer}
                        </p>
                        <p className="mt-2.5 text-sm text-[var(--fg-muted)] leading-relaxed">
                          {cert.details}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)]">
                        <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>{cert.date}</span>
                      </span>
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
