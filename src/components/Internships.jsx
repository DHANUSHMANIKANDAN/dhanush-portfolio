import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Code2 } from 'lucide-react';
import { internships } from '../data/experience';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

export function Internships() {
  return (
    <section id="internships" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Foundational"
          highlight="engineering training"
          description="Hands-on full stack Python and responsive frontend internships focused on real-world delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {internships.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard3D maxTilt={5} className="rounded-3xl">
                <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="icon-box-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                        <Code2 className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="theme-badge inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider mb-2">
                          Internship
                        </span>
                        <h3 className="font-display text-xl font-bold text-[var(--fg)] leading-snug">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                          {item.company}
                        </p>
                      </div>
                    </div>
                  </div>

                  {item.duration && (
                    <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)]">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{item.duration}</span>
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5 flex-1">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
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
    </section>
  );
}
