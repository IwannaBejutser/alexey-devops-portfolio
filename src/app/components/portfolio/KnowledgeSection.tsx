import { type KeyboardEvent, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HRule, Label, Reveal } from './PortfolioUI';
import { MOTION_EASE } from './motion';
import { SystemOrbit } from './DecorativeSVG';

export interface KnowledgeNode {
  name: string;
  desc: string;
}

interface KnowledgeLevel {
  label: string;
  status: string;
  items: KnowledgeNode[];
}

interface KnowledgeCopy {
  sysLabel: string;
  title: string;
  note: string;
  levels: KnowledgeLevel[];
}

type Filter = 'all' | 'practiced' | 'learning' | 'planned';

const CONNECTIONS: Record<string, string[]> = {
  Linux: ['Networking', 'SSH', 'Docker', 'Zabbix'],
  Networking: ['Linux', 'DNS', 'SSH', 'Nginx'],
  Сети: ['Linux', 'DNS', 'SSH', 'Nginx'],
  SSH: ['Linux', 'Networking', 'Сети', 'Ansible'],
  Nginx: ['Linux', 'Networking', 'Сети', 'Docker'],
  Docker: ['Linux', 'CI/CD', 'Kubernetes'],
  Git: ['CI/CD', 'Ansible'],
  Zabbix: ['Linux', 'PostgreSQL', 'Grafana', 'Observability'],
  PostgreSQL: ['Zabbix', 'Grafana'],
  VMware: ['Linux', 'Networking', 'Сети'],
  DNS: ['Networking', 'Сети', 'Linux'],
  'NFS/SMB': ['Linux', 'Networking', 'Сети'],
  Prometheus: ['Grafana', 'Kubernetes', 'Observability'],
  Grafana: ['Prometheus', 'Zabbix', 'Observability'],
  Ansible: ['Linux', 'SSH', 'Git', 'CI/CD'],
  'CI/CD': ['Git', 'Docker', 'Kubernetes'],
  Kubernetes: [
    'Docker',
    'Prometheus',
    'Terraform',
    'Advanced K8s',
    'K8s Advanced',
  ],
  Terraform: ['Cloud', 'Облако', 'Kubernetes'],
  Cloud: ['Terraform', 'Kubernetes'],
  Облако: ['Terraform', 'Kubernetes'],
  'Advanced K8s': ['Kubernetes', 'Observability'],
  'K8s Advanced': ['Kubernetes', 'Observability'],
  Observability: ['Prometheus', 'Grafana', 'Zabbix'],
};

const categoryForLevel = (index: number): Exclude<Filter, 'all'> =>
  index <= 1 ? 'practiced' : index === 2 ? 'learning' : 'planned';

export function KnowledgeSection({
  knowledge,
  activeNode: storedNode,
  onSelect,
  lang,
}: {
  knowledge: KnowledgeCopy;
  activeNode: KnowledgeNode | null;
  onSelect: (node: KnowledgeNode | null) => void;
  lang: 'en' | 'ru';
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());
  const isRu = lang === 'ru';
  const filters: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: isRu ? 'ВСЕ' : 'ALL' },
    { id: 'practiced', label: isRu ? 'ПРАКТИКА' : 'PRACTICED' },
    { id: 'learning', label: isRu ? 'ИЗУЧАЮ' : 'LEARNING' },
    { id: 'planned', label: isRu ? 'ПЛАНЫ' : 'PLANNED' },
  ];

  const visibleLevels = knowledge.levels
    .map((level, index) => ({
      level,
      index,
      category: categoryForLevel(index),
    }))
    .filter(({ category }) => filter === 'all' || category === filter);
  const visibleNodes = visibleLevels.flatMap(({ level }) => level.items);
  const allNodes = knowledge.levels.flatMap((level) => level.items);
  const aliases: Record<string, string> = {
    Networking: 'Сети',
    Сети: 'Networking',
    Cloud: 'Облако',
    Облако: 'Cloud',
    'Advanced K8s': 'K8s Advanced',
    'K8s Advanced': 'Advanced K8s',
  };
  const activeNode =
    visibleNodes.find(
      (node) =>
        node.name === storedNode?.name ||
        node.name === aliases[storedNode?.name ?? ''],
    ) ?? null;
  const activeLevelIndex = knowledge.levels.findIndex((level) =>
    level.items.some((item) => item.name === activeNode?.name),
  );
  const activeConnections = (
    activeNode ? (CONNECTIONS[activeNode.name] ?? []) : []
  )
    .map((name) => allNodes.find((item) => item.name === name))
    .filter((node): node is KnowledgeNode => Boolean(node));

  const confidence = (levelIndex: number) => {
    if (levelIndex === 0) return isRu ? 'РАБОЧЕЕ ЗНАНИЕ' : 'WORKING KNOWLEDGE';
    if (levelIndex === 1) return isRu ? 'ПРИМЕНЕНО В LAB' : 'APPLIED IN LAB';
    if (levelIndex === 2) return isRu ? 'ИЗУЧАЮ СЕЙЧАС' : 'LEARNING NOW';
    return isRu ? 'В ПЛАНЕ' : 'PLANNED';
  };

  const projectForLevel = (levelIndex: number) =>
    levelIndex <= 1
      ? { label: 'Linux Homelab Infrastructure', href: '#practice' }
      : levelIndex === 2
        ? { label: isRu ? 'Учебный трек' : 'Learning track', href: '#system' }
        : {
            label: isRu ? 'Технический roadmap' : 'Technical roadmap',
            href: '#system',
          };

  const focusNode = (name: string) => {
    const layout = window.matchMedia('(min-width: 768px)').matches
      ? 'desktop'
      : 'mobile';
    nodeRefs.current.get(`${layout}:${name}`)?.focus();
  };

  const onNodeKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    node: KnowledgeNode,
  ) => {
    const currentIndex = visibleNodes.findIndex(
      (item) => item.name === node.name,
    );
    let nextIndex: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      nextIndex = (currentIndex + 1) % visibleNodes.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      nextIndex =
        (currentIndex - 1 + visibleNodes.length) % visibleNodes.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = visibleNodes.length - 1;
    else return;

    event.preventDefault();
    const next = visibleNodes[nextIndex];
    onSelect(next);
    focusNode(next.name);
  };

  const nodeButton = (
    item: KnowledgeNode,
    levelIndex: number,
    mobile = false,
  ) => {
    const selected = activeNode?.name === item.name;
    return (
      <button
        key={item.name}
        ref={(element) => {
          const key = `${mobile ? 'mobile' : 'desktop'}:${item.name}`;
          if (element) nodeRefs.current.set(key, element);
          else nodeRefs.current.delete(key);
        }}
        type="button"
        onFocus={() => onSelect(item)}
        onClick={() => onSelect(item)}
        onKeyDown={(event) => onNodeKeyDown(event, item)}
        aria-pressed={selected}
        aria-label={`${item.name}: ${item.desc}. ${confidence(levelIndex)}`}
        className={
          mobile
            ? `font-mono text-xs tracking-[0.08em] ${selected ? 'text-[var(--brand)]' : 'text-muted-foreground'}`
            : `group/node relative block w-full py-2 text-left font-mono text-[11px] tracking-[0.08em] transition-colors ${selected ? 'text-[var(--brand)]' : 'text-muted-foreground hover:text-foreground'}`
        }
      >
        {!mobile && (
          <span
            className={`absolute -left-[23px] top-1/2 h-[5px] w-[5px] -translate-y-1/2 transition-colors ${selected ? 'bg-[var(--brand)]' : 'bg-border group-hover/node:bg-foreground'}`}
          />
        )}
        {item.name}
      </button>
    );
  };

  return (
    <section
      id="system"
      className="relative overflow-hidden px-6 py-24 md:px-10 md:py-36"
    >
      <SystemOrbit className="pointer-events-none absolute -right-24 top-8 hidden h-[420px] w-[420px] text-border opacity-40 lg:block" />
      <HRule />
      <div className="pt-12">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>{knowledge.sysLabel}</Label>
              <h2
                className="mt-4 whitespace-pre-line font-['Oswald'] font-bold leading-[0.92]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
              >
                {knowledge.title}
              </h2>
            </div>
            <p className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground md:pb-1">
              {knowledge.note}
            </p>
          </div>
        </Reveal>

        <div
          className="mt-10 flex flex-wrap gap-2"
          aria-label={
            isRu ? 'Фильтры карты знаний' : 'Knowledge system filters'
          }
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => {
                setFilter(item.id);
                onSelect(null);
              }}
              className={`min-h-11 border px-4 font-mono text-[10px] tracking-[0.12em] transition-colors ${filter === item.id ? 'border-[var(--brand)] text-[var(--brand)]' : 'border-border text-muted-foreground hover:text-foreground'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative mt-14 hidden md:block">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-border" />
          <motion.div
            className="absolute left-0 top-[7px] h-px w-full origin-left bg-[var(--brand)]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.3, ease: MOTION_EASE }}
          />
          <div
            className="grid gap-7"
            style={{
              gridTemplateColumns: `repeat(${visibleLevels.length}, minmax(0, 1fr))`,
            }}
          >
            {visibleLevels.map(({ level, index: levelIndex }, visibleIndex) => (
              <motion.div
                key={level.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: visibleIndex * 0.08,
                  duration: 0.55,
                  ease: MOTION_EASE,
                }}
                className="relative pt-9"
              >
                <span className="absolute left-0 top-0 h-[15px] w-[15px] border border-[var(--brand)] bg-background" />
                <div className="mb-7 min-h-20">
                  <p className="font-['Oswald'] text-2xl font-semibold leading-none">
                    {level.label}
                  </p>
                  <Label className="mt-2 block opacity-60">
                    {level.status}
                  </Label>
                  <span className="mt-3 inline-block border border-border px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted-foreground">
                    {confidence(levelIndex)}
                  </span>
                </div>
                <div className="relative space-y-1 border-l border-border pl-5">
                  {level.items.map((item) => nodeButton(item, levelIndex))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 md:hidden">
          {visibleLevels.map(({ level, index: levelIndex }) => (
            <div key={level.label} className="border-t border-border py-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="font-['Oswald'] text-xl font-semibold">
                    {level.label}
                  </span>
                  <Label className="mt-2 block opacity-60">
                    {confidence(levelIndex)}
                  </Label>
                </div>
                <Label className="text-right opacity-60">{level.status}</Label>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-4">
                {level.items.map((item) => nodeButton(item, levelIndex, true))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-10 min-h-36 border-t border-border pt-5"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode?.name || 'empty'}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl font-mono text-[11px] leading-relaxed tracking-[0.06em] text-muted-foreground"
            >
              {activeNode ? (
                <>
                  <p>
                    <span className="text-[var(--brand)]">
                      {activeNode.name}
                    </span>{' '}
                    — {activeNode.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="border border-border px-2 py-1 text-[9px]">
                      {confidence(activeLevelIndex)}
                    </span>
                    <a
                      href={projectForLevel(activeLevelIndex).href}
                      className="border border-border px-2 py-1 text-[9px] text-foreground transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    >
                      {isRu ? 'ПРОЕКТ' : 'PROJECT'} /{' '}
                      {projectForLevel(activeLevelIndex).label}
                    </a>
                  </div>
                  {activeConnections.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <span className="text-[9px] opacity-60">
                        {isRu ? 'СВЯЗАНО С' : 'CONNECTED TO'}
                      </span>
                      {activeConnections.map((node) => (
                        <button
                          key={node.name}
                          type="button"
                          onClick={() => {
                            setFilter('all');
                            onSelect(node);
                            window.requestAnimationFrame(() =>
                              focusNode(node.name),
                            );
                          }}
                          className="min-h-11 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-[var(--brand)]"
                        >
                          {node.name}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <p>{knowledge.note}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
