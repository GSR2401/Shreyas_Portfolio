import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type ElementType } from 'react';

export interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: ElementType;
}

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

/** Renders a single animated character, reading opacity from the shared scroll progress. */
function AnimatedChar({ char, progress, start, end }: AnimatedCharProps) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  // A lone space character renders with its natural width and remains a
  // valid line-wrap point as long as `white-space` stays at its default
  // `normal` here — setting `pre` per character (even just on the space)
  // would suppress wrapping at every one of these boundaries and force
  // the whole paragraph onto a single unbroken line.
  return (
    <motion.span aria-hidden="true" style={{ opacity }}>
      {char}
    </motion.span>
  );
}

/**
 * Per-character scroll-reveal text. Screen readers get the full text via a
 * visually-hidden node; the per-character spans are aria-hidden.
 */
export default function AnimatedText({ text, className, as = 'p' }: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const Wrapper = as;

  if (shouldReduceMotion) {
    return <Wrapper className={className}>{text}</Wrapper>;
  }

  const chars = text.split('');
  const count = chars.length || 1;

  return (
    <div ref={ref}>
      <Wrapper className={className}>
        <span className="sr-only">{text}</span>
        {chars.map((char, index) => {
          const start = index / count;
          const end = (index + 1) / count;
          return (
            <AnimatedChar
              key={`${char}-${index}`}
              char={char}
              progress={scrollYProgress}
              start={start}
              end={end}
            />
          );
        })}
      </Wrapper>
    </div>
  );
}
