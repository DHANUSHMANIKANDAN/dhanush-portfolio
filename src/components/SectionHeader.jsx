import { motion } from 'framer-motion';

export function SectionHeader({ eyebrow, title, highlight, description, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-14 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1.5px] w-7 bg-[var(--accent)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[var(--fg)] leading-[1.14]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.05rem] text-[var(--fg-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
