import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, Sparkles, Languages } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Turning ideas into"
          highlight="reliable software"
          description="Grounded in computer science, frontend craft, Python backends, and applied AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait card — natural unedited photo */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <TiltCard3D maxTilt={5} className="rounded-3xl">
              <div className="glass-panel glass-panel-hover rounded-3xl p-4 h-full">
              <div className="overflow-hidden rounded-2xl aspect-[4/4.2] bg-[var(--bg-elevated)]">
                <img
                  src={profile.avatar}
                  alt={profile.avatarAlt}
                  className="h-full w-full object-cover object-[48%_16%] transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mt-4 space-y-2.5 px-1 pb-1">
                <div className="flex items-center gap-2.5 text-sm text-[var(--fg-muted)]">
                  <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[var(--fg-muted)]">
                  <GraduationCap className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>B.Tech AI &amp; ML · GPA 8.08/10</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[var(--fg-muted)]">
                  <Code2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>React.js · Python · REST APIs</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[var(--fg-muted)]">
                  <Languages className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>{profile.languages.join(', ')}</span>
                </div>
              </div>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Bio & factual stats */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Developer Profile</span>
              </div>

              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[1rem] sm:text-[1.06rem] leading-[1.78] text-[var(--fg-muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Factual highlight strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {profile.highlights.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.44, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard3D maxTilt={7} className="rounded-2xl">
                    <div className="glass-panel glass-panel-hover rounded-2xl p-5 h-full">
                      <p className="font-display text-3xl font-bold text-gradient leading-none">
                        {stat.value}
                      </p>
                      <p className="mt-2.5 text-sm font-semibold text-[var(--fg)]">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--fg-subtle)]">
                        {stat.sublabel}
                      </p>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
