import { type FormEvent, type KeyboardEvent, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CodeIcon } from './Icons';
import { HRule, Label, Reveal } from './PortfolioUI';

type CommandName =
  'help' | 'about' | 'skills' | 'projects' | 'status' | 'contact';

interface Entry {
  command: string;
  output: string[];
  links?: Array<{ label: string; href: string }>;
}

const COMMANDS: CommandName[] = [
  'help',
  'about',
  'skills',
  'projects',
  'status',
  'contact',
];

export function TerminalSection({ lang }: { lang: 'en' | 'ru' }) {
  const [value, setValue] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [completionIndex, setCompletionIndex] = useState(0);
  const completionPrefix = useRef<string | null>(null);
  const historyDraft = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);
  const isRu = lang === 'ru';

  const responses: Record<CommandName, Entry> = {
    help: {
      command: 'help',
      output: [
        isRu ? 'Доступные безопасные команды:' : 'Available safe commands:',
        COMMANDS.join(' · '),
      ],
    },
    about: {
      command: 'about',
      output: [
        isRu
          ? 'Алексей — junior DevOps-инженер с опытом фронтенд-разработки.'
          : 'Alexey is a junior DevOps engineer with a frontend development background.',
        isRu
          ? 'Фокус: Linux, сети, мониторинг и автоматизация.'
          : 'Focus: Linux, networking, monitoring and automation.',
      ],
    },
    skills: {
      command: 'skills',
      output: [
        'Linux · Networking · SSH · Nginx · Docker · Git',
        'Zabbix · PostgreSQL · DNS · NFS/SMB · VMware',
        isRu
          ? 'Изучаю: Ansible · CI/CD · Kubernetes'
          : 'Learning: Ansible · CI/CD · Kubernetes',
      ],
      links: [
        {
          label: isRu ? 'Открыть карту знаний' : 'Open knowledge system',
          href: '#system',
        },
      ],
    },
    projects: {
      command: 'projects',
      output: [
        isRu
          ? '01 / Linux Homelab Infrastructure — сеть, сервисы, мониторинг и диагностика.'
          : '01 / Linux Homelab Infrastructure — networking, services, monitoring and troubleshooting.',
        isRu
          ? '02 / DevOps Portfolio — React, TypeScript, accessibility и автоматические проверки.'
          : '02 / DevOps Portfolio — React, TypeScript, accessibility and automated quality checks.',
      ],
      links: [
        { label: 'Linux Homelab', href: '#practice' },
        { label: 'GitHub', href: 'https://github.com/IwannaBejutser' },
      ],
    },
    status: {
      command: 'status',
      output: [
        isRu ? 'SYSTEM / READY' : 'SYSTEM / READY',
        isRu
          ? 'Статус: открыт к предложениям.'
          : 'Status: open to opportunities.',
      ],
    },
    contact: {
      command: 'contact',
      output: [
        isRu ? 'Доступные каналы связи:' : 'Available contact channels:',
      ],
      links: [
        { label: 'Email', href: 'mailto:jutserjutserov@gmail.com' },
        { label: 'Telegram', href: 'https://t.me/pouuop' },
        { label: 'GitHub', href: 'https://github.com/IwannaBejutser' },
      ],
    },
  };

  const runCommand = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    const output = COMMANDS.includes(command as CommandName)
      ? responses[command as CommandName]
      : {
          command,
          output: [
            isRu
              ? `Команда «${command}» не найдена. Введите help.`
              : `Command “${command}” not found. Type help.`,
          ],
        };

    setEntries((current) => [...current.slice(-5), output]);
    setValue('');
    setHistoryIndex(-1);
    historyDraft.current = '';
    completionPrefix.current = null;
    setCompletionIndex(0);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const commands = entries.map((entry) => entry.command);
    if (event.key === 'Tab' && !event.shiftKey) {
      const prefix = completionPrefix.current ?? value.trim().toLowerCase();
      const matches = COMMANDS.filter((command) => command.startsWith(prefix));
      if (
        prefix &&
        matches.length &&
        !(matches.length === 1 && value === matches[0])
      ) {
        event.preventDefault();
        completionPrefix.current = prefix;
        const next = matches[completionIndex % matches.length];
        setValue(next);
        setCompletionIndex((index) => index + 1);
      }
      return;
    }
    if (event.key === 'ArrowUp' && commands.length) {
      event.preventDefault();
      completionPrefix.current = null;
      setCompletionIndex(0);
      if (historyIndex === -1) historyDraft.current = value;
      const next = Math.min(commands.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setValue(commands[commands.length - 1 - next]);
    }
    if (event.key === 'ArrowDown' && historyIndex >= 0) {
      event.preventDefault();
      completionPrefix.current = null;
      setCompletionIndex(0);
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(
        next < 0 ? historyDraft.current : commands[commands.length - 1 - next],
      );
    }
  };

  return (
    <section id="terminal" className="px-6 py-24 md:px-10 md:py-36">
      <HRule />
      <div className="pt-12">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>SYS / CLI</Label>
              <h2 className="mt-4 font-['Oswald'] text-4xl font-bold leading-none md:text-6xl">
                {isRu ? 'DEVOPS-ТЕРМИНАЛ' : 'DEVOPS TERMINAL'}
              </h2>
            </div>
            <p className="max-w-md text-sm font-light leading-relaxed text-muted-foreground">
              {isRu
                ? 'Дополнительный способ изучить портфолио. Обычная навигация остаётся доступной.'
                : 'An optional way to explore the portfolio. Standard navigation remains available.'}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden border border-border bg-card/45">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2 text-[var(--brand)]">
                <CodeIcon size={15} />
                <span className="font-mono text-[10px] tracking-[0.14em]">
                  alexey@portfolio:~
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground">
                SAFE MODE
              </span>
            </div>

            <div
              className="min-h-64 space-y-5 px-4 py-5 font-mono text-[11px] leading-relaxed md:px-6"
              role="log"
              aria-live="polite"
              aria-label={isRu ? 'Вывод терминала' : 'Terminal output'}
            >
              {entries.length === 0 && (
                <div className="text-muted-foreground">
                  <p>
                    {isRu
                      ? 'Введите help для списка команд.'
                      : 'Type help to list commands.'}
                  </p>
                  <p className="mt-1 opacity-60">{COMMANDS.join(' · ')}</p>
                </div>
              )}
              {entries.map((entry, index) => (
                <motion.div
                  key={`${entry.command}-${index}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p>
                    <span className="text-[var(--brand)]">$</span>{' '}
                    {entry.command}
                  </p>
                  <div className="mt-2 space-y-1 text-muted-foreground">
                    {entry.output.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    {entry.links && (
                      <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                        {entry.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-[var(--brand)]"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-center border-t border-border px-4 md:px-6"
            >
              <span
                className="font-mono text-xs text-[var(--brand)]"
                aria-hidden="true"
              >
                $
              </span>
              <label htmlFor="terminal-command" className="sr-only">
                {isRu ? 'Команда терминала' : 'Terminal command'}
              </label>
              <input
                ref={inputRef}
                id="terminal-command"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setHistoryIndex(-1);
                  setCompletionIndex(0);
                  completionPrefix.current = null;
                }}
                onKeyDown={onKeyDown}
                aria-describedby="terminal-autocomplete-hint"
                autoComplete="off"
                spellCheck={false}
                placeholder={isRu ? 'Введите команду…' : 'Enter command…'}
                onBlur={() => {
                  completionPrefix.current = null;
                  setCompletionIndex(0);
                }}
                className="min-h-14 min-w-0 flex-1 bg-transparent px-3 font-mono text-base placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="min-h-11 px-3 font-mono text-[10px] tracking-[0.12em] text-muted-foreground transition-colors hover:text-[var(--brand)]"
              >
                ENTER
              </button>
            </form>
            <div
              id="terminal-autocomplete-hint"
              className="border-t border-border/60 px-4 py-2 font-mono text-[9px] tracking-[0.08em] text-muted-foreground md:px-6"
            >
              <span className="text-[var(--brand)]">TAB</span>{' '}
              {isRu
                ? '— автодополнение · ↑↓ — история команд'
                : '— autocomplete · ↑↓ — command history'}
              {value.trim() &&
                COMMANDS.some((command) =>
                  command.startsWith(value.trim().toLowerCase()),
                ) && (
                  <span className="ml-3 opacity-70">
                    {isRu ? 'ВАРИАНТ' : 'SUGGESTION'} /{' '}
                    {COMMANDS.find((command) =>
                      command.startsWith(value.trim().toLowerCase()),
                    )}
                  </span>
                )}
            </div>
          </div>
        </Reveal>

        <div
          className="mt-5 flex flex-wrap gap-2"
          aria-label={isRu ? 'Быстрые команды' : 'Quick commands'}
        >
          {COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => {
                runCommand(command);
                inputRef.current?.focus();
              }}
              className="min-h-11 border border-border px-3 font-mono text-[10px] tracking-[0.1em] text-muted-foreground transition-colors hover:border-[var(--brand)] hover:text-foreground"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
