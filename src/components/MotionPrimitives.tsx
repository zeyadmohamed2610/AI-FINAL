import { type ReactNode, useRef, useState, useCallback, type MouseEvent } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="h-[2px] w-full bg-gradient-to-l from-[#F0A500] via-[#38BDF8] to-[#34D399] origin-right pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({ children, className = '', delay = 0 }: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  maxTiltDeg?: number;
}

/**
 * Interactive GPU-composited 3D perspective tilt card with subtle directional sheen.
 */
export function TiltCard({
  children,
  className = '',
  onClick,
  ariaLabel,
  maxTiltDeg = 4.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * maxTiltDeg * 2;
      const rx = (0.5 - py) * maxTiltDeg * 2;
      setTilt({ rx, ry, gx: px * 100, gy: py * 100, hovered: true });
    },
    [maxTiltDeg],
  );

  const handleLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  }, []);

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        scale: tilt.hovered ? 1.012 : 1,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      style={{ transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(240, 165, 0, 0.10), rgba(56, 189, 248, 0.04) 40%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.button>
  );
}

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransition({ routeKey, children }: PageTransitionProps) {
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
