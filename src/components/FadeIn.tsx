import { motion, useReducedMotion } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';

export interface FadeInProps {
  as?: ElementType;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Polymorphic Framer Motion scroll-reveal wrapper.
 *
 * Built with `motion.create()` (the supported factory in this project's
 * framer-motion version) rather than the deprecated `motion(Component)`
 * call syntax.
 */
export default function FadeIn({
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  children,
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const Static = as;
    return (
      <Static className={className} style={{ opacity: 1 }}>
        {children}
      </Static>
    );
  }

  const MotionComponent = motion.create(as);

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
