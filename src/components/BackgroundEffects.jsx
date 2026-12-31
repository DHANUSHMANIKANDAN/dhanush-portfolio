/**
 * Subtle, lightweight background depth layer with soft drifting orbs
 * and minimal architectural geometric accents.
 */
export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle ambient glow orbs */}
      <div
        style={{ background: 'var(--blob-a)' }}
        className="absolute -top-40 right-[8%] h-[30rem] w-[30rem] rounded-full blur-[130px] opacity-40 animate-drift-a"
      />
      <div
        style={{ background: 'var(--blob-c)' }}
        className="absolute top-[42%] -left-32 h-[26rem] w-[26rem] rounded-full blur-[130px] opacity-35 animate-drift-b"
      />
      <div
        style={{ background: 'var(--blob-b)' }}
        className="absolute bottom-[8%] right-[12%] h-[22rem] w-[22rem] rounded-full blur-[120px] opacity-30 animate-drift-a"
      />

      {/* Minimal geometric accents — ultra subtle */}
      <div className="hidden md:block absolute top-[24%] right-[6%] h-24 w-24 rounded-3xl border border-[var(--border)] opacity-35 rotate-12 animate-float-slow" />
      <div className="hidden md:block absolute top-[58%] left-[4%] h-16 w-16 rounded-full border border-[var(--border-strong)] opacity-30 animate-float-reverse" />
      <div className="hidden lg:block absolute bottom-[18%] right-[8%] h-20 w-20 rounded-2xl border border-[var(--border)] opacity-25 -rotate-12 animate-float-slow" />
    </div>
  );
}
