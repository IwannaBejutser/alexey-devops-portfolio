import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { MOTION_EASE } from './motion';

export function Label({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground ${className}`}
    >
      {children}
    </span>
  );
}

export function HRule({ className = '' }: { className?: string }) {
  return <div className={`w-full border-t border-border ${className}`} />;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: MOTION_EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
