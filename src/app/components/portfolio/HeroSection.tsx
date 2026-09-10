import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowDownIcon } from './Icons';
import { Label } from './PortfolioUI';
import { MOTION_EASE } from './motion';
import { DataRoute } from './DataRoute';

interface HeroCopy {
  line1: string;
  line2: string;
  line3: string;
  sub1: string;
  sub2: string;
  scroll: string;
  projectAction: string;
  resumeAction: string;
  meta: Array<{ label: string; value: string }>;
}

function HeroBlueprint() {
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { amount: 0.08 });
  const nodes = [
    {
      cx: 480,
      cy: 270,
      delay: 0.6,
      label: 'NODE / 01',
      coords: '48.2°N  16.4°E',
    },
    {
      cx: 960,
      cy: 540,
      delay: 0.8,
      label: 'NODE / 02',
      coords: 'CORE / ACTIVE',
    },
    {
      cx: 1440,
      cy: 270,
      delay: 0.7,
      label: 'NODE / 03',
      coords: '52.5°N  13.4°E',
    },
    {
      cx: 1440,
      cy: 540,
      delay: 0.9,
      label: 'NODE / 04',
      coords: 'LINK / STABLE',
    },
    { cx: 480, cy: 810, delay: 1, label: 'NODE / 05', coords: 'LAT / 41.9°N' },
  ];
  const dataRoutes = [
    {
      d: 'M480 270H1440',
      nodes: [
        { x: 480, y: 270, at: 0 },
        { x: 1440, y: 270, at: 1 },
      ],
      duration: 4.1,
      delay: 1.2,
      pause: 7.5,
    },
    {
      d: 'M480 270L960 540H1440',
      nodes: [
        { x: 480, y: 270, at: 0 },
        { x: 960, y: 540, at: 0.58 },
        { x: 1440, y: 540, at: 1 },
      ],
      duration: 5.4,
      delay: 2.9,
      pause: 9,
    },
    {
      d: 'M1440 270V540',
      nodes: [
        { x: 1440, y: 270, at: 0 },
        { x: 1440, y: 540, at: 1 },
      ],
      duration: 2.8,
      delay: 5.1,
      pause: 10.5,
    },
    {
      d: 'M480 810V270',
      nodes: [
        { x: 480, y: 810, at: 0 },
        { x: 480, y: 270, at: 1 },
      ],
      duration: 3.7,
      delay: 4,
      pause: 8.5,
    },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.07">
        {[
          { x1: 0, y1: 270, x2: 1920, y2: 270, length: 2200, delay: 0.1 },
          { x1: 0, y1: 540, x2: 1920, y2: 540, length: 2200, delay: 0.3 },
          { x1: 0, y1: 810, x2: 1920, y2: 810, length: 2200, delay: 0.2 },
          { x1: 480, y1: 0, x2: 480, y2: 1080, length: 1200, delay: 0.4 },
          { x1: 960, y1: 0, x2: 960, y2: 1080, length: 1200, delay: 0.5 },
          { x1: 1440, y1: 0, x2: 1440, y2: 1080, length: 1200, delay: 0.4 },
        ].map((line) => (
          <motion.line
            key={`${line.x1}-${line.y1}-${line.x2}-${line.y2}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            strokeDasharray={line.length}
            initial={{ strokeDashoffset: line.length }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, delay: line.delay, ease: 'easeInOut' }}
          />
        ))}
        {[
          { x1: 0, y1: 0, x2: 480, y2: 270, delay: 0.8 },
          { x1: 960, y1: 270, x2: 1440, y2: 540, delay: 1 },
          { x1: 1440, y1: 540, x2: 1920, y2: 270, delay: 0.9 },
        ].map((line) => (
          <motion.line
            key={`${line.x1}-${line.y1}-${line.x2}-${line.y2}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            strokeDasharray="600"
            initial={{ strokeDashoffset: 600 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, delay: line.delay }}
          />
        ))}
      </g>

      {dataRoutes.map((route) => (
        <DataRoute
          key={route.d}
          d={route.d}
          nodes={route.nodes}
          duration={route.duration}
          delay={route.delay}
          pause={route.pause}
          strokeWidth={1.25}
          opacity={0.45}
          enabled={inView}
        />
      ))}

      {nodes.map((node) => (
        <motion.g
          key={node.label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: node.delay, duration: 0.4, ease: 'backOut' }}
          style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
        >
          <circle
            cx={node.cx}
            cy={node.cy}
            r="4"
            fill="currentColor"
            opacity="0.12"
          />
          <circle
            cx={node.cx}
            cy={node.cy}
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.08"
          />
          <line
            x1={node.cx - 14}
            y1={node.cy}
            x2={node.cx - 6}
            y2={node.cy}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
          />
          <line
            x1={node.cx + 6}
            y1={node.cy}
            x2={node.cx + 14}
            y2={node.cy}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
          />
          <line
            x1={node.cx}
            y1={node.cy - 14}
            x2={node.cx}
            y2={node.cy - 6}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
          />
          <line
            x1={node.cx}
            y1={node.cy + 6}
            x2={node.cx}
            y2={node.cy + 14}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
          />
          <text
            x={node.cx + 18}
            y={node.cy - 4}
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9"
            fill="currentColor"
            opacity="0.12"
          >
            {node.label}
          </text>
          <text
            x={node.cx + 18}
            y={node.cy + 8}
            fontFamily="'JetBrains Mono', monospace"
            fontSize="8"
            fill="currentColor"
            opacity="0.08"
          >
            {node.coords}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

export function HeroSection({ hero }: { hero: HeroCopy }) {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-20"
    >
      <HeroBlueprint />
      <div className="relative z-10 px-6 md:px-10 pt-12 md:pt-20 flex-1 flex flex-col justify-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18, delayChildren: 0.25 },
            },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: MOTION_EASE },
              },
            }}
            className="mb-10"
          >
            <Label>SYS / 001</Label>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--brand)] ml-3">
              PROFILE / ACTIVE
            </span>
          </motion.div>

          <h1
            className="mb-10 font-['Oswald'] font-bold leading-[1.1] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 9.5rem)' }}
          >
            {[hero.line1, hero.line2, hero.line3].map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  variants={{
                    hidden: { y: '102%' },
                    visible: {
                      y: 0,
                      transition: {
                        duration: 0.9,
                        ease: MOTION_EASE,
                        delay: index * 0.1,
                      },
                    },
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
              }}
              className="text-base font-light text-muted-foreground leading-relaxed max-w-xs"
            >
              {hero.sub1}
              <br />
              {hero.sub2}
            </motion.p>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
              }}
              className="grid grid-cols-2 gap-x-8 gap-y-5"
            >
              {hero.meta.map((item) => (
                <div key={item.label}>
                  <Label className="block mb-1">{item.label}</Label>
                  <span className="text-sm font-light">{item.value}</span>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="mt-8 mb-8 flex flex-wrap gap-3">
            <a
              href="#practice"
              className="inline-flex min-h-11 items-center border border-[var(--brand)] bg-[var(--brand)] px-5 font-mono text-xs text-background"
            >
              {hero.projectAction}
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-11 items-center border border-border px-5 font-mono text-xs hover:border-[var(--brand)]"
            >
              {hero.resumeAction}
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="relative z-10 px-6 md:px-10 pb-8 flex items-center gap-3"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{
            repeat: reduceMotion ? 0 : Infinity,
            duration: 2,
            ease: 'easeInOut',
          }}
        >
          <ArrowDownIcon size={14} />
        </motion.div>
        <Label>{hero.scroll}</Label>
      </motion.div>
    </section>
  );
}
