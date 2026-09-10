import { useId, useRef, useState } from 'react';
import { motion, useReducedMotion, useInView } from 'motion/react';
import { DataRoute } from './DataRoute';

// ── Infrastructure Topology SVG ───────────────────────────────────────────────
const LAB_NODES = [
  { id: 'internet', label: 'INTERNET', x: 160, y: 28, shape: 'hexagon' },
  { id: 'workstation', label: 'WKSTN', x: 50, y: 92, shape: 'rect' },
  { id: 'router', label: 'ROUTER', x: 160, y: 92, shape: 'diamond' },
  { id: 'server', label: 'SERVER', x: 75, y: 188, shape: 'circle' },
  { id: 'node1', label: 'NODE1', x: 160, y: 188, shape: 'circle' },
  { id: 'node2', label: 'NODE2', x: 250, y: 188, shape: 'circle' },
];

const LAB_LINES = [
  { id: 'wan', x1: 160, y1: 37, x2: 160, y2: 81, internal: false },
  { id: 'workstation', x1: 59, y1: 92, x2: 147, y2: 92, internal: false },
  { id: 'server', x1: 153, y1: 100, x2: 82, y2: 180, internal: true },
  { id: 'node1', x1: 160, y1: 103, x2: 160, y2: 178, internal: true },
  { id: 'node2', x1: 168, y1: 100, x2: 243, y2: 180, internal: true },
];

const LAB_SERVICES = [
  { x: 28, y: 223, width: 94, label: 'DNS / SSH / NTP' },
  { x: 124, y: 223, width: 76, label: 'NGINX / SMB' },
  { x: 208, y: 223, width: 72, label: 'NFS / FTP' },
];

export function InfraTopologySVG({
  stage,
  lang,
}: {
  stage: number;
  lang: 'en' | 'ru';
}) {
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<SVGSVGElement>(null);
  const inView = useInView(viewportRef);
  const titleId = useId();
  const descId = useId();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const activeColor = 'var(--brand)';
  const faultColor = '#d97745';
  const isFoundationNode = (id: string) =>
    ['internet', 'workstation', 'router'].includes(id);
  const nodeEmphasis = (id: string) => stage > 0 || isFoundationNode(id);

  return (
    <svg
      ref={viewportRef}
      viewBox="0 0 320 260"
      className="w-full max-w-none mx-auto"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>
        {lang === 'ru'
          ? 'Схема домашней Linux-инфраструктуры'
          : 'Linux homelab infrastructure topology'}
      </title>
      <desc id={descId}>
        {lang === 'ru'
          ? 'Интернет, рабочая станция, маршрутизатор и три Linux-узла с сервисами и мониторингом.'
          : 'Internet, workstation, router and three Linux nodes with services and monitoring.'}
      </desc>
      {/* Base topology */}
      {LAB_LINES.map((l) => (
        <motion.line
          key={l.id}
          initial={false}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke={activeColor}
          strokeWidth={stage >= 1 || !l.internal ? 1.4 : 0.8}
          strokeDasharray={stage === 0 && l.internal ? '4 4' : 'none'}
          animate={{
            opacity:
              hoveredNode && (l.id === hoveredNode || hoveredNode === 'router')
                ? 1
                : stage >= 1 || !l.internal
                  ? 0.72
                  : 0.2,
          }}
          transition={{ duration: 0.6 }}
        />
      ))}

      {/* Stage 01: traffic crosses workstation → router → internet. */}
      {stage === 0 && (
        <>
          <DataRoute
            d="M50 92H160V28"
            nodes={[
              { x: 50, y: 92, at: 0 },
              { x: 160, y: 92, at: 0.62 },
              { x: 160, y: 28, at: 1 },
            ]}
            duration={2.8}
            delay={0.2}
            pause={0.9}
            strokeWidth={1.8}
          />
          <DataRoute
            d="M160 28V92H50"
            nodes={[
              { x: 160, y: 28, at: 0 },
              { x: 160, y: 92, at: 0.38 },
              { x: 50, y: 92, at: 1 },
            ]}
            duration={2.8}
            delay={2.15}
            pause={1.15}
            strokeWidth={1.5}
            opacity={0.48}
          />
        </>
      )}

      {/* Stages 02–03: SSH and service traffic fans out from the router. */}
      {(stage === 1 || stage === 2) && (
        <>
          <DataRoute
            d="M160 92L75 188"
            nodes={[
              { x: 160, y: 92, at: 0 },
              { x: 75, y: 188, at: 1 },
            ]}
            duration={2.25}
            delay={0.15}
            pause={1.2}
            strokeWidth={1.7}
          />
          <DataRoute
            d="M160 92V188"
            nodes={[
              { x: 160, y: 92, at: 0 },
              { x: 160, y: 188, at: 1 },
            ]}
            duration={1.9}
            delay={1.05}
            pause={1.45}
            strokeWidth={1.7}
          />
          <DataRoute
            d="M160 92L250 188"
            nodes={[
              { x: 160, y: 92, at: 0 },
              { x: 250, y: 188, at: 1 },
            ]}
            duration={2.35}
            delay={2.1}
            pause={1.25}
            strokeWidth={1.7}
          />
        </>
      )}

      {/* Stages 04–05: monitoring data returns from agents to the server. */}
      {stage >= 3 && (
        <>
          <DataRoute
            d="M160 188Q117 145 75 188"
            nodes={[
              { x: 160, y: 188, at: 0 },
              { x: 75, y: 188, at: 1 },
            ]}
            duration={2.7}
            delay={0.4}
            pause={1.1}
            strokeWidth={1.5}
          />
          <DataRoute
            d="M250 188Q162 130 75 188"
            nodes={[
              { x: 250, y: 188, at: 0 },
              { x: 75, y: 188, at: 1 },
            ]}
            duration={3.3}
            delay={1.9}
            pause={1.35}
            strokeWidth={1.5}
          />
        </>
      )}

      {/* Nodes */}
      {LAB_NODES.map((n) => (
        <motion.g
          key={n.id}
          initial={false}
          role="button"
          tabIndex={0}
          aria-label={`${n.label} topology node`}
          onPointerEnter={() => setHoveredNode(n.id)}
          onPointerLeave={() => setHoveredNode(null)}
          onFocus={() => setHoveredNode(n.id)}
          onBlur={() => setHoveredNode(null)}
          animate={{
            opacity: hoveredNode === n.id || nodeEmphasis(n.id) ? 1 : 0.32,
            scale: hoveredNode === n.id ? 1.14 : 1,
          }}
          transition={{ duration: 0.6 }}
          style={{
            cursor: 'crosshair',
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        >
          {n.shape === 'circle' && (
            <circle
              cx={n.x}
              cy={n.y}
              r="8"
              fill="none"
              stroke={
                hoveredNode === n.id || nodeEmphasis(n.id)
                  ? activeColor
                  : 'currentColor'
              }
              strokeWidth={
                hoveredNode === n.id ? 2.2 : nodeEmphasis(n.id) ? 1.5 : 0.8
              }
            />
          )}
          {n.shape === 'rect' && (
            <rect
              x={n.x - 8}
              y={n.y - 8}
              width="16"
              height="16"
              fill="none"
              stroke={
                hoveredNode === n.id || nodeEmphasis(n.id)
                  ? activeColor
                  : 'currentColor'
              }
              strokeWidth={
                hoveredNode === n.id ? 2.2 : nodeEmphasis(n.id) ? 1.5 : 0.8
              }
            />
          )}
          {n.shape === 'diamond' && (
            <polygon
              points={`${n.x},${n.y - 11} ${n.x + 10},${n.y} ${n.x},${n.y + 11} ${n.x - 10},${n.y}`}
              fill="none"
              stroke={
                hoveredNode === n.id || nodeEmphasis(n.id)
                  ? activeColor
                  : 'currentColor'
              }
              strokeWidth={
                hoveredNode === n.id ? 2.2 : nodeEmphasis(n.id) ? 1.5 : 0.8
              }
            />
          )}
          {n.shape === 'hexagon' && (
            <polygon
              points={`${n.x},${n.y - 9} ${n.x + 8},${n.y - 4.5} ${n.x + 8},${n.y + 4.5} ${n.x},${n.y + 9} ${n.x - 8},${n.y + 4.5} ${n.x - 8},${n.y - 4.5}`}
              fill="none"
              stroke={
                hoveredNode === n.id || nodeEmphasis(n.id)
                  ? activeColor
                  : 'currentColor'
              }
              strokeWidth={
                hoveredNode === n.id ? 2.2 : nodeEmphasis(n.id) ? 1.5 : 0.8
              }
            />
          )}
          {(hoveredNode === n.id || nodeEmphasis(n.id)) && (
            <circle
              cx={n.x}
              cy={n.y}
              r="2.5"
              fill={activeColor}
              opacity="0.8"
            />
          )}
          <text
            x={n.x}
            y={n.y + 22}
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10"
            fill={
              hoveredNode === n.id || nodeEmphasis(n.id)
                ? activeColor
                : 'currentColor'
            }
            opacity={hoveredNode === n.id ? 1 : nodeEmphasis(n.id) ? 0.9 : 0.25}
          >
            {n.label}
          </text>
        </motion.g>
      ))}

      {/* Stage 03+: services attach to their hosts */}
      {stage >= 2 &&
        LAB_SERVICES.map((service, i) => (
          <motion.g
            key={service.label}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.45 }}
          >
            <rect
              x={service.x}
              y={service.y}
              width={service.width}
              height="16"
              fill="var(--background)"
              stroke={activeColor}
              strokeWidth="0.7"
              opacity="0.9"
            />
            <text
              x={service.x + service.width / 2}
              y={service.y + 10.5}
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="5.7"
              fill={activeColor}
            >
              {service.label}
            </text>
          </motion.g>
        ))}

      {/* Stage 04+: monitoring plane connects server and agents */}
      {stage >= 3 && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <path
            d="M75 174 Q117 142 160 174 M75 174 Q163 126 250 174"
            fill="none"
            stroke={activeColor}
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.35"
          />
          <text
            x="75"
            y="160"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="6"
            fill={activeColor}
          >
            ZABBIX / PG
          </text>
          <text
            x="160"
            y="164"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="5.5"
            fill={activeColor}
          >
            AGENT
          </text>
          <text
            x="250"
            y="164"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="5.5"
            fill={activeColor}
          >
            AGENT
          </text>
          {[75, 160, 250].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy="188"
              r="12"
              fill="none"
              stroke={activeColor}
              strokeWidth="0.8"
              animate={{
                scale: [0.85, 1.2, 0.85],
                opacity: [0.15, 0.55, 0.15],
              }}
              transition={{
                duration: 2,
                repeat: reduceMotion || !inView ? 0 : Infinity,
                delay: i * 0.22,
              }}
            />
          ))}
        </motion.g>
      )}

      {/* Stage 05: a route enters a fault state and recovers */}
      {stage === 4 && inView && !reduceMotion && (
        <g>
          <motion.line
            x1="160"
            y1="103"
            x2="160"
            y2="178"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            animate={{
              stroke: [activeColor, faultColor, faultColor, activeColor],
              opacity: [0.6, 1, 1, 0.75],
              strokeDashoffset: [0, -18],
            }}
            transition={{
              duration: 3.2,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'linear',
            }}
          />
          <motion.g
            animate={{ opacity: [0, 1, 1, 0, 0] }}
            transition={{ duration: 3.2, repeat: reduceMotion ? 0 : Infinity }}
          >
            <line
              x1="154"
              y1="134"
              x2="166"
              y2="146"
              stroke={faultColor}
              strokeWidth="2"
            />
            <line
              x1="166"
              y1="134"
              x2="154"
              y2="146"
              stroke={faultColor}
              strokeWidth="2"
            />
          </motion.g>
          <motion.circle
            cx="160"
            cy="140"
            r="6"
            fill="none"
            stroke={activeColor}
            strokeWidth="1.3"
            animate={{
              opacity: [0, 0, 0, 1, 0],
              scale: [0.7, 0.7, 0.7, 1.25, 1.4],
            }}
            transition={{ duration: 3.2, repeat: reduceMotion ? 0 : Infinity }}
          />
          <motion.text
            x="160"
            y="255"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="6"
            animate={{
              fill: [activeColor, faultColor, faultColor, activeColor],
              opacity: [0.6, 1, 1, 0.9],
            }}
            transition={{ duration: 3.2, repeat: reduceMotion ? 0 : Infinity }}
          >
            {lang === 'ru'
              ? 'СБОЙ  /  МАРШРУТ ВОССТАНОВЛЕН'
              : 'FAULT DETECTED  /  ROUTE RESTORED'}
          </motion.text>
        </g>
      )}
    </svg>
  );
}
