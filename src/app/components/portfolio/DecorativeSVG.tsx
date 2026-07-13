import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export function SystemOrbit({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { amount: 0.1 });
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 360 360"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor">
        {[42, 82, 122, 160].map((radius, index) => (
          <motion.circle
            key={radius}
            cx="180"
            cy="180"
            r={radius}
            strokeWidth={index === 2 ? 1 : 0.6}
            strokeDasharray={index % 2 ? '5 9' : '2 7'}
            animate={
              reduceMotion || !inView
                ? undefined
                : { rotate: index % 2 ? 360 : -360 }
            }
            transition={{
              duration: 24 + index * 8,
              repeat: reduceMotion || !inView ? 0 : Infinity,
              ease: 'linear',
            }}
            style={{ transformOrigin: '180px 180px' }}
          />
        ))}
        <path d="M20 180H340M180 20V340" strokeWidth="0.5" opacity="0.5" />
        <path
          d="M67 67L293 293M293 67L67 293"
          strokeWidth="0.5"
          opacity="0.25"
        />
      </g>
      {[0, 90, 180, 270].map((angle, index) => {
        const radians = (angle * Math.PI) / 180;
        const x = 180 + Math.cos(radians) * 122;
        const y = 180 + Math.sin(radians) * 122;
        return (
          <motion.rect
            key={angle}
            x={x - 4}
            y={y - 4}
            width="8"
            height="8"
            fill="var(--brand)"
            animate={
              reduceMotion || !inView ? undefined : { opacity: [0.25, 1, 0.25] }
            }
            transition={{
              duration: 2.4,
              repeat: reduceMotion || !inView ? 0 : Infinity,
              delay: index * 0.35,
            }}
          />
        );
      })}
      <circle cx="180" cy="180" r="7" fill="var(--brand)" />
      <circle
        cx="180"
        cy="180"
        r="18"
        fill="none"
        stroke="var(--brand)"
        opacity="0.45"
      />
    </svg>
  );
}

export function SignalMatrix({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { amount: 0.1 });
  const points = [
    [24, 72],
    [88, 28],
    [142, 92],
    [212, 40],
    [276, 82],
    [338, 24],
  ];
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 360 120"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.45">
        <path d="M24 72L88 28L142 92L212 40L276 82L338 24" />
        <path
          d="M24 72L142 92L276 82M88 28L212 40L338 24"
          strokeDasharray="3 7"
        />
      </g>
      {points.map(([x, y], index) => (
        <motion.g
          key={`${x}-${y}`}
          animate={
            reduceMotion || !inView ? undefined : { opacity: [0.35, 1, 0.35] }
          }
          transition={{
            duration: 2.2,
            repeat: reduceMotion || !inView ? 0 : Infinity,
            delay: index * 0.22,
          }}
        >
          <circle
            cx={x}
            cy={y}
            r="8"
            fill="none"
            stroke="var(--brand)"
            opacity="0.35"
          />
          <rect x={x - 3} y={y - 3} width="6" height="6" fill="var(--brand)" />
        </motion.g>
      ))}
    </svg>
  );
}
