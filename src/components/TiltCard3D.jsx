import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Lightweight Apple-inspired 3D perspective tilt wrapper.
 * Automatically disables pointer tilt and glare on touch devices or when reduced motion is preferred.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  scale = 1.012,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const cardScale = useSpring(rawScale, { stiffness: 300, damping: 26 });
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, var(--tilt-glare), transparent 70%)`;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const enabled = canHover && !prefersReduced;

  const handleMouseMove = (e) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawScale.set(scale);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawScale.set(1);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: enabled ? 1100 : undefined }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enabled
            ? {
                rotateX,
                rotateY,
                scale: cardScale,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}

        {enabled && glare && (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: glareOpacity,
              borderRadius: 'inherit',
            }}
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}
