import { motion } from 'motion/react';
import { HRule, Label, Reveal } from './PortfolioUI';
import { MOTION_EASE } from './motion';
import { SignalMatrix } from './DecorativeSVG';

interface BackgroundCopy {
  sysLabel: string;
  title: string[];
  statement: string[];
  body: string;
  skills: string[];
  note: string;
}

interface ProfileCopy {
  title: string;
  id: string;
  fields: Array<{ label: string; value: string }>;
}

export function ProfileSection({
  background,
  profile,
}: {
  background: BackgroundCopy;
  profile: ProfileCopy;
}) {
  return (
    <section
      id="profile"
      className="relative overflow-hidden py-24 md:py-36 px-6 md:px-10"
    >
      <SignalMatrix className="pointer-events-none absolute right-6 top-20 hidden w-[360px] text-border opacity-35 lg:block" />
      <HRule />
      <div className="pt-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5">
          <Reveal>
            <Label>{background.sysLabel}</Label>
            <h2
              className="font-['Oswald'] font-bold mt-4 leading-[0.92] whitespace-pre-line break-words max-w-full"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              {background.title.join('\n')}
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <Reveal delay={0.12}>
            <div className="mb-8">
              {background.statement.map((line) => (
                <p
                  key={line}
                  className="font-['Oswald'] font-semibold leading-[0.95] text-muted-foreground"
                  style={{ fontSize: 'clamp(1.6rem, 3.5vw, 3.5rem)' }}
                >
                  {line}
                </p>
              ))}
            </div>
            <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-md mb-10">
              {background.body}
            </p>

            <div>
              <Label className="block mb-4">{background.note}</Label>
              <div className="flex flex-wrap gap-3">
                {background.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.55,
                      ease: MOTION_EASE,
                    }}
                    className="border border-border px-3 py-1.5 font-mono text-xs tracking-[0.1em] text-muted-foreground hover:border-[var(--brand)] hover:text-foreground transition-colors duration-200"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-24">
        <HRule />
      </div>
      <div className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-3">
          <Reveal>
            <h2
              className="font-['Oswald'] font-bold mt-4"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
            >
              {profile.title}
            </h2>
            <p className="font-mono text-[10px] text-muted-foreground mt-2 tracking-[0.15em]">
              ID / {profile.id}
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-9 md:pl-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
            {profile.fields.map((field, index) => (
              <Reveal key={field.label} delay={index * 0.05} y={18}>
                <div className="border-t border-border py-5 pr-6">
                  <Label className="block mb-2">{field.label}</Label>
                  <p className="text-sm font-light">{field.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
