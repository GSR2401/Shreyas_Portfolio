import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

/**
 * Pointer-following wrapper. Translates its inner element toward the
 * pointer while the pointer is within `padding` px of the wrapped
 * element's bounding box, then eases back to rest.
 *
 * Disabled entirely on coarse (touch) pointers and under
 * prefers-reduced-motion.
 */
export default function Magnet({ children, padding = 150, strength = 4, className }: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    setIsCoarsePointer(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const disabled = shouldReduceMotion === true || isCoarsePointer;

  useEffect(() => {
    if (disabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner) return;

      const rect = wrapper.getBoundingClientRect();
      const withinX = event.clientX >= rect.left - padding && event.clientX <= rect.right + padding;
      const withinY = event.clientY >= rect.top - padding && event.clientY <= rect.bottom + padding;

      if (withinX && withinY) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = event.clientX - centerX;
        const dy = event.clientY - centerY;
        setIsActive(true);
        inner.style.transform = `translate3d(${dx / strength}px, ${dy / strength}px, 0)`;
      } else {
        setIsActive(false);
        inner.style.transform = 'translate3d(0,0,0)';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [disabled, padding, strength]);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className={className}>
      <div
        ref={innerRef}
        style={{
          transform: 'translate3d(0,0,0)',
          transition: isActive ? 'transform .3s ease-out' : 'transform .6s ease-in-out',
        }}
      >
        {children}
      </div>
    </div>
  );
}
