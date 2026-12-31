import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  BrainCircuit,
  Layers,
  Layout,
  Server,
  Smartphone,
  Webhook,
} from 'lucide-react';
import { services } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

const serviceIcons = {
  Layout,
  Layers,
  Atom,
  Server,
  Webhook,
  Smartphone,
  BrainCircuit,
};

export function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="How I can"
          highlight="help you build"
          description="Capabilities spanning responsive interfaces, React engineering, Python APIs, and applied AI."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || Layout;
            const isPrimary = index % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.46, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard3D maxTilt={6} className="rounded-3xl">
                  <article className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col h-full">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl mb-5 ${
                        isPrimary ? 'icon-box-primary' : 'icon-box-secondary'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>

                    <h3 className="font-display text-lg font-bold text-[var(--fg)] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--fg-muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </article>
                </TiltCard3D>
              </motion.div>
            );
          })}

          {/* Balanced closing CTA card */}
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.46, delay: services.length * 0.055, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="btn-primary group rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center rounded-full border border-white/25 bg-black/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider mb-4">
                Let&apos;s Collaborate
              </span>
              <h3 className="font-display text-lg font-bold leading-snug">
                Hiring or planning a new build?
              </h3>
              <p className="mt-2.5 text-sm opacity-90 leading-relaxed">
                Reach out to discuss Full Stack, React, Python, or AI engineering opportunities.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
