import { useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'motion/react';

interface RouteNode {
  x: number;
  y: number;
  /** Normalized arrival time along the route, from 0 to 1. */
  at: number;
}

export function DataRoute({
  d,
  nodes,
  delay = 0,
  duration = 4,
  pause = 1,
  strokeWidth = 1.4,
  opacity = 0.55,
  enabled = true,
}: {
  d: string;
  nodes: RouteNode[];
  delay?: number;
  duration?: number;
  pause?: number;
  strokeWidth?: number;
  opacity?: number;
  enabled?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<SVGGElement>(null);
  const inView = useInView(ref);
  if (reduceMotion || !enabled || !inView)
    return (
      <g ref={ref}>
        <path d={d} fill="none" stroke="transparent" />
      </g>
    );

  const cycle = duration + pause;
  const pulseDuration = Math.min(0.58, cycle * 0.18);

  return (
    <g ref={ref} aria-hidden="true">
      <motion.path
        d={d}
        pathLength={1}
        fill="none"
        stroke="var(--brand)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="0.028 0.972"
        initial={{ strokeDashoffset: 1, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity }}
        transition={{
          strokeDashoffset: {
            duration,
            delay,
            ease: 'linear',
            repeat: Infinity,
            repeatDelay: pause,
          },
          opacity: { duration: 0.25, delay },
        }}
        style={{ filter: 'drop-shadow(0 0 2px var(--brand))' }}
        vectorEffect="non-scaling-stroke"
      />

      {nodes.map((node, index) => (
        <motion.circle
          key={`${node.x}-${node.y}-${index}`}
          cx={node.x}
          cy={node.y}
          r="8"
          fill="none"
          stroke="var(--brand)"
          strokeWidth={Math.max(0.8, strokeWidth * 0.7)}
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: [0, 0.72, 0], scale: [0.65, 1.25, 1.65] }}
          transition={{
            duration: pulseDuration,
            delay: delay + duration * node.at,
            ease: 'easeOut',
            repeat: Infinity,
            repeatDelay: cycle - pulseDuration,
          }}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            filter: 'drop-shadow(0 0 2px var(--brand))',
          }}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
}
