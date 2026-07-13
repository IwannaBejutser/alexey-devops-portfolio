import { HRule, Label, Reveal } from './PortfolioUI';

export function ResumeSection({ lang }: { lang: 'en' | 'ru' }) {
  const isRu = lang === 'ru';
  const copy = isRu
    ? {
        title: 'РЕЗЮМЕ',
        intro:
          'Junior DevOps-инженер с опытом фронтенд-разработки. Фокусируюсь на Linux, сетях, мониторинге и автоматизации.',
        focus: 'ТЕКУЩИЙ ФОКУС',
        focusText:
          'DevOps · Linux · Инфраструктура · Автоматизация · Мониторинг',
        experience: 'ПРАКТИКА',
        project: 'Linux Homelab Infrastructure',
        projectText:
          'Многоузловая виртуальная Linux-среда: маршрутизация, SSH, DNS, Nginx, NFS/SMB, Zabbix и PostgreSQL.',
        background: 'ОПЫТ',
        backgroundText:
          'Фронтенд-разработка: JavaScript, React, HTML, CSS/SCSS и Git.',
        updated: 'Актуально на июль 2026',
        print: 'ПЕЧАТНАЯ ВЕРСИЯ',
        viewRu: 'PDF НА РУССКОМ',
        viewEn: 'PDF IN ENGLISH',
      }
    : {
        title: 'RESUME',
        intro:
          'Junior DevOps engineer with a frontend development background, focused on Linux, networking, monitoring and automation.',
        focus: 'CURRENT FOCUS',
        focusText: 'DevOps · Linux · Infrastructure · Automation · Monitoring',
        experience: 'PRACTICE',
        project: 'Linux Homelab Infrastructure',
        projectText:
          'Multi-node virtual Linux environment covering routing, SSH, DNS, Nginx, NFS/SMB, Zabbix and PostgreSQL.',
        background: 'BACKGROUND',
        backgroundText:
          'Frontend development with JavaScript, React, HTML, CSS/SCSS and Git.',
        updated: 'Updated July 2026',
        print: 'PRINT VERSION',
        viewRu: 'PDF НА РУССКОМ',
        viewEn: 'PDF IN ENGLISH',
      };

  return (
    <section
      id="resume"
      className="resume-section px-6 py-24 md:px-10 md:py-36"
    >
      <HRule />
      <div className="pt-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>SYS / CV</Label>
              <h2 className="mt-4 font-['Oswald'] text-5xl font-bold leading-none md:text-7xl">
                {copy.title}
              </h2>
            </div>
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
              {copy.updated}
            </p>
          </div>
        </Reveal>

        <div className="resume-sheet mt-12 border border-border p-6 md:p-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-['Oswald'] text-3xl font-bold tracking-[0.04em]">
                ALEXEY
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[var(--brand)]">
                JUNIOR DEVOPS ENGINEER
              </p>
              <p className="mt-7 text-sm font-light leading-relaxed text-muted-foreground">
                {copy.intro}
              </p>
              <div className="mt-8 space-y-3 font-mono text-[10px] tracking-[0.06em]">
                <a
                  className="block underline decoration-border underline-offset-4"
                  href="mailto:jutserjutserov@gmail.com"
                >
                  jutserjutserov@gmail.com
                </a>
                <a
                  className="block underline decoration-border underline-offset-4"
                  href="https://github.com/IwannaBejutser"
                >
                  github.com/IwannaBejutser
                </a>
                <a
                  className="block underline decoration-border underline-offset-4"
                  href="https://t.me/pouuop"
                >
                  t.me/pouuop
                </a>
              </div>
            </div>

            <div className="space-y-7 md:col-span-8 md:border-l md:border-border md:pl-10">
              <div>
                <Label className="block mb-2">{copy.focus}</Label>
                <p className="text-sm leading-relaxed">{copy.focusText}</p>
              </div>
              <div>
                <Label className="block mb-2">{copy.experience}</Label>
                <a
                  href="#practice"
                  className="font-['Oswald'] text-2xl font-semibold underline decoration-border underline-offset-4"
                >
                  {copy.project}
                </a>
                <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-muted-foreground">
                  {copy.projectText}
                </p>
              </div>
              <div>
                <Label className="block mb-2">{copy.background}</Label>
                <p className="max-w-2xl text-sm font-light leading-relaxed text-muted-foreground">
                  {copy.backgroundText}
                </p>
              </div>
              <div className="grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
                <div>
                  <Label className="block mb-2">CORE</Label>
                  <p className="text-xs leading-relaxed">
                    Linux · Git · Networking · SSH · Nginx · Docker
                  </p>
                </div>
                <div>
                  <Label className="block mb-2">HANDS-ON</Label>
                  <p className="text-xs leading-relaxed">
                    Zabbix · PostgreSQL · VMware · DNS · NFS/SMB
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="resume-actions mt-6 flex flex-wrap gap-3">
          <a
            href="/resume/alexey-resume-ru.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center border border-border px-4 font-mono text-[10px] tracking-[0.1em] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            {copy.viewRu}
          </a>
          <a
            href="/resume/alexey-resume-en.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center border border-border px-4 font-mono text-[10px] tracking-[0.1em] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            {copy.viewEn}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 border border-border px-4 font-mono text-[10px] tracking-[0.1em] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            {copy.print}
          </button>
        </div>
      </div>
    </section>
  );
}
