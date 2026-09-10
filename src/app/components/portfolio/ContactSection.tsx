import type { RefObject } from 'react';
import { motion } from 'motion/react';
import { CodeIcon, MailIcon, NetworkIcon, SendIcon } from './Icons';
import { HRule, Label } from './PortfolioUI';
import { MOTION_EASE } from './motion';
import { DataRoute } from './DataRoute';

interface ContactCopy {
  sysLabel: string;
  title: string[];
  status1: string;
  status2: string;
  links: Array<{ label: string; icon: string; href: string }>;
}

export function ContactSection({
  contact,
  visible,
  sectionRef,
}: {
  contact: ContactCopy;
  visible: boolean;
  sectionRef: RefObject<HTMLElement>;
}) {
  return (
    <section
      ref={sectionRef}
      id="contact"
      data-visible={visible}
      className="py-24 md:py-36 px-6 md:px-10 relative overflow-hidden"
    >
      <svg
        viewBox="0 0 1920 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="0.6" fill="none" opacity="0.035">
          <line x1="0" y1="150" x2="1920" y2="150" />
          <line x1="640" y1="300" x2="1280" y2="300" />
          <line x1="0" y1="450" x2="1920" y2="450" />
          <line x1="640" y1="0" x2="640" y2="600" />
          <line x1="1280" y1="0" x2="1280" y2="600" />
          <line x1="0" y1="0" x2="640" y2="150" />
          <line x1="640" y1="150" x2="1280" y2="450" />
          <line x1="1280" y1="150" x2="1920" y2="450" />
          {[640, 1280].map((x) => (
            <g key={x}>
              <circle cx={x} cy={300} r="6" />
              <circle cx={x} cy={300} r="16" />
              <line x1={x - 22} y1={300} x2={x - 8} y2={300} />
              <line x1={x + 8} y1={300} x2={x + 22} y2={300} />
            </g>
          ))}
        </g>
        {visible && (
          <>
            <DataRoute
              d="M0 150H640V300H1280V450H1920"
              nodes={[
                { x: 640, y: 300, at: 0.36 },
                { x: 1280, y: 300, at: 0.67 },
              ]}
              duration={7.2}
              delay={0.8}
              pause={2.2}
              strokeWidth={1.2}
              opacity={0.32}
            />
            <DataRoute
              d="M1920 150H1280V300H640V450H0"
              nodes={[
                { x: 1280, y: 300, at: 0.36 },
                { x: 640, y: 300, at: 0.67 },
              ]}
              duration={7.6}
              delay={4.2}
              pause={2.6}
              strokeWidth={1.1}
              opacity={0.26}
            />
          </>
        )}
      </svg>

      <HRule />
      <div className="relative z-10 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
        >
          <Label>{contact.sysLabel}</Label>
        </motion.div>

        <h2
          className="mt-10 mb-16 font-['Oswald'] font-bold leading-[1.1]"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
        >
          {contact.title.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                initial={{ y: '102%' }}
                animate={visible ? { y: 0 } : {}}
                transition={{
                  duration: 0.9,
                  ease: MOTION_EASE,
                  delay: index * 0.12,
                }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <div className="flex flex-wrap gap-5 mb-16">
          {contact.links
            .filter((link) => link.href !== '#')
            .map((link, index) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  ease: MOTION_EASE,
                  delay: 0.25 + index * 0.08,
                }}
              >
                <a
                  href={link.href}
                  aria-label={`${link.label}${link.href === '#' ? ' — link pending' : ''}`}
                  aria-disabled={link.href === '#' || undefined}
                  tabIndex={link.href === '#' ? -1 : undefined}
                  onClick={
                    link.href === '#'
                      ? (event) => event.preventDefault()
                      : undefined
                  }
                  className={`group flex min-h-11 items-center gap-2.5 border border-border px-5 py-3 transition-all duration-300 ${link.href === '#' ? 'cursor-not-allowed opacity-55' : 'hover:-translate-y-0.5 hover:border-[var(--brand)]'}`}
                >
                  {link.icon === 'github' && <CodeIcon size={16} />}
                  {link.icon === 'mail' && <MailIcon size={16} />}
                  {link.icon === 'telegram' && <SendIcon size={16} />}
                  {link.icon === 'linkedin' && <NetworkIcon size={16} />}
                  <span className="font-mono text-[11px] tracking-[0.12em]">
                    {link.label}
                  </span>
                </a>
              </motion.div>
            ))}
        </div>

        <HRule />
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex gap-5">
            <Label className="text-[var(--brand)]">{contact.status1}</Label>
            <Label>{contact.status2}</Label>
          </div>
          <Label>UPDATED / 2026</Label>
        </div>
      </div>
    </section>
  );
}
