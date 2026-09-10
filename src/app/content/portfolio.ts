// ── Types ─────────────────────────────────────────────────────────────────────
export type Lang = 'en' | 'ru';

// ── Translations ──────────────────────────────────────────────────────────────
export const T = {
  en: {
    logo: 'ALEXEY',
    logoSub: 'DEVOPS',
    nav: [
      { id: 'system', label: 'SYSTEM' },
      { id: 'practice', label: 'PRACTICE' },
      { id: 'profile', label: 'PROFILE' },
      { id: 'contact', label: 'CONTACT' },
    ],
    hero: {
      line1: 'BUILDING',
      line2: 'SYSTEMS THAT',
      line3: 'MAKE SENSE.',
      sub1: 'Frontend background.',
      sub2: 'Infrastructure direction.',
      meta: [
        { label: 'FOCUS', value: 'DevOps / Infrastructure' },
        { label: 'BACKGROUND', value: 'Frontend Development' },
        { label: 'STATUS', value: 'Open to work' },
        { label: 'BASE', value: 'Linux / Networking / Docker' },
      ],
      scroll: 'SCROLL',
      projectAction: 'EXPLORE HOME LAB',
      resumeAction: 'VIEW RESUME',
    },
    dir: {
      sysLabel: 'SYS / 002',
      act1: ['I STARTED', 'WITH INTERFACES.'],
      act2: [
        'THEN I BECAME',
        'MORE INTERESTED',
        'IN WHAT RUNS',
        'BEHIND THEM.',
      ],
      words: [
        'SERVERS.',
        'NETWORKS.',
        'DEPLOYMENT.',
        'MONITORING.',
        'AUTOMATION.',
      ],
      act3: ['THAT’S WHERE', 'DEVOPS STARTED', 'FOR ME.'],
      body: 'I started with frontend development, working with interfaces, JavaScript and React. Over time, my attention shifted toward the systems behind applications: Linux, networks, deployment, services, monitoring and automation.',
    },
    knowledge: {
      sysLabel: 'SYS / 003',
      title: 'KNOWLEDGE\nSYSTEM',
      note: 'Select a node to inspect',
      levels: [
        {
          label: 'CORE',
          status: 'FOUNDATION',
          items: [
            {
              name: 'Linux',
              desc: 'Processes / Permissions / Services / Networking / Troubleshooting',
            },
            {
              name: 'Git',
              desc: 'Version control / Branching / Collaboration workflows',
            },
            {
              name: 'Networking',
              desc: 'TCP/IP / DNS / Routing / Protocols / Subnets',
            },
            { name: 'SSH', desc: 'Remote access / Key-based auth / Tunneling' },
            {
              name: 'Nginx',
              desc: 'Web server / Reverse proxy / Configuration',
            },
            {
              name: 'Docker',
              desc: 'Images / Containers / Volumes / Networking',
            },
          ],
        },
        {
          label: 'HANDS-ON',
          status: 'PRACTICED IN LABS',
          items: [
            {
              name: 'Zabbix',
              desc: 'Server / Agents / PostgreSQL / Triggers / Monitoring',
            },
            { name: 'PostgreSQL', desc: 'Database admin / Queries / Backup' },
            {
              name: 'VMware',
              desc: 'Virtual machines / Snapshots / Network adapters',
            },
            { name: 'DNS', desc: 'Records / Zones / Internal resolution' },
            { name: 'NFS/SMB', desc: 'File sharing / Mount / Permissions' },
            {
              name: 'Prometheus',
              desc: 'Metrics collection / Scraping / Exporters',
            },
            {
              name: 'Grafana',
              desc: 'Dashboards / Data sources / Visualization',
            },
          ],
        },
        {
          label: 'LEARNING',
          status: 'IN PROGRESS',
          items: [
            {
              name: 'Ansible',
              desc: 'Configuration automation / Playbooks / Inventory',
            },
            {
              name: 'CI/CD',
              desc: 'Pipelines / Automation / Deployment strategies',
            },
            {
              name: 'Kubernetes',
              desc: 'Fundamentals / Pods / Services / Deployments',
            },
          ],
        },
        {
          label: 'NEXT',
          status: 'PLANNED',
          items: [
            {
              name: 'Terraform',
              desc: 'Infrastructure as Code / State / Providers',
            },
            {
              name: 'Cloud',
              desc: 'AWS / GCP / Core infrastructure primitives',
            },
            {
              name: 'Advanced K8s',
              desc: 'Networking / Storage / Operators / Helm',
            },
            {
              name: 'Observability',
              desc: 'Tracing / Metrics / Logs / Alerting stack',
            },
          ],
        },
      ],
    },
    lab: {
      sysLabel: 'SYS / 004',
      title: 'FEATURED LAB',
      name: ['LINUX HOMELAB', 'INFRASTRUCTURE'],
      sub: 'A multi-node virtual Linux environment built to practice networking, routing, service deployment, monitoring and infrastructure troubleshooting.',
      stages: [
        {
          id: '01',
          label: 'NETWORK',
          title: 'Network Foundation',
          body: 'Built an isolated virtual network and configured a Linux machine as a router between NAT and internal hosts using VMware.',
          topics: ['VMware', 'NAT', 'Routing', 'Linux'],
        },
        {
          id: '02',
          label: 'REMOTE ACCESS',
          title: 'Remote Access',
          body: 'Configured SSH access and key-based authentication between all Linux hosts across the virtual environment.',
          topics: ['SSH', 'Key auth', 'Remote admin'],
        },
        {
          id: '03',
          label: 'SERVICES',
          title: 'Service Layer',
          body: 'Deployed and configured internal DNS, Nginx web server, FTP, SMB, NFS file services and NTP time synchronization.',
          topics: ['DNS', 'Nginx', 'NFS', 'SMB', 'FTP', 'NTP'],
        },
        {
          id: '04',
          label: 'MONITORING',
          title: 'Monitoring Stack',
          body: 'Deployed Zabbix Server backed by PostgreSQL and connected all Linux hosts as monitored agents with triggers.',
          topics: ['Zabbix', 'PostgreSQL', 'Agents', 'Triggers'],
        },
        {
          id: '05',
          label: 'TROUBLESHOOTING',
          title: 'Diagnosis & Recovery',
          body: 'Diagnosed and resolved routing, DNS, firewall, SSH, service and connectivity issues across the virtual infrastructure.',
          topics: ['Routing', 'DNS', 'Firewall', 'Recovery'],
        },
      ],
    },
    bg: {
      sysLabel: 'SYS / 005',
      title: ['FROM REQUEST', 'TO SERVICE'],
      statement: ['Understand the application.', 'Trace the whole path.'],
      body: 'Frontend experience helps me connect a browser error to the systems behind it: inspect an HTTP request, distinguish an application failure from a network issue, and check how build configuration affects deployment.',
      skills: ['HTTP', 'Browser DevTools', 'Build configuration', 'Git'],
      note: 'A developer’s perspective on infrastructure',
    },
    profile: {
      title: 'PROFILE',
      id: '001',
      fields: [
        { label: 'NAME', value: 'Alexey' },
        { label: 'CURRENT FOCUS', value: 'DevOps' },
        { label: 'BACKGROUND', value: 'Frontend Development' },
        {
          label: 'INTERESTS',
          value: 'Linux · Infrastructure · Automation · Monitoring',
        },
        { label: 'LANGUAGES', value: 'Russian · English' },
        { label: 'STATUS', value: 'Open to opportunities' },
        { label: 'UPDATED', value: '2026' },
      ],
    },
    contact: {
      sysLabel: 'SYS / 006',
      title: ['LET’S BUILD', 'SOMETHING', 'RELIABLE.'],
      status1: 'SYSTEM / READY',
      status2: 'STATUS / OPEN TO WORK',
      links: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/IwannaBejutser',
        },
        {
          label: 'Email',
          icon: 'mail',
          href: 'mailto:jutserjutserov@gmail.com',
        },
        { label: 'Telegram', icon: 'telegram', href: 'https://t.me/pouuop' },
        { label: 'LinkedIn', icon: 'linkedin', href: '#' },
      ],
    },
  },
  ru: {
    logo: 'АЛЕКСЕЙ',
    logoSub: 'DEVOPS',
    nav: [
      { id: 'system', label: 'СИСТЕМА' },
      { id: 'practice', label: 'ПРАКТИКА' },
      { id: 'profile', label: 'ПРОФИЛЬ' },
      { id: 'contact', label: 'КОНТАКТ' },
    ],
    hero: {
      line1: 'СТРОЮ',
      line2: 'СИСТЕМЫ КОТОРЫЕ',
      line3: 'РАБОТАЮТ.',
      sub1: 'Опыт во фронтенде.',
      sub2: 'Направление — инфраструктура.',
      meta: [
        { label: 'ФОКУС', value: 'DevOps / Инфраструктура' },
        { label: 'ОПЫТ', value: 'Фронтенд-разработка' },
        { label: 'СТАТУС', value: 'Открыт к предложениям' },
        { label: 'ОСНОВА', value: 'Linux / Сети / Docker' },
      ],
      scroll: 'ПРОКРУТИТЬ',
      projectAction: 'ПОСМОТРЕТЬ HOME LAB',
      resumeAction: 'ОТКРЫТЬ РЕЗЮМЕ',
    },
    dir: {
      sysLabel: 'SYS / 002',
      act1: ['Я НАЧИНАЛ', 'С ИНТЕРФЕЙСОВ.'],
      act2: ['ПОТОМ МНЕ СТАЛО', 'ИНТЕРЕСНЕЕ', 'ТО, ЧТО РАБОТАЕТ', 'ЗА НИМИ.'],
      words: ['СЕРВЕРЫ.', 'СЕТИ.', 'ДЕПЛОЙ.', 'МОНИТОРИНГ.', 'АВТОМАТИЗАЦИЯ.'],
      act3: ['ВОТ ТАК', 'НАЧАЛСЯ МОЙ', 'DEVOPS.'],
      body: 'Я начал с фронтенд-разработки — интерфейсы, JavaScript и React. Постепенно моё внимание сместилось к системам за приложениями: Linux, сети, деплой, сервисы, мониторинг и автоматизация.',
    },
    knowledge: {
      sysLabel: 'SYS / 003',
      title: 'КАРТА\nЗНАНИЙ',
      note: 'Выберите узел для описания',
      levels: [
        {
          label: 'ОСНОВА',
          status: 'ФУНДАМЕНТ',
          items: [
            {
              name: 'Linux',
              desc: 'Процессы / Права / Сервисы / Сети / Диагностика',
            },
            { name: 'Git', desc: 'Контроль версий / Ветки / Рабочие процессы' },
            { name: 'Сети', desc: 'TCP/IP / DNS / Маршрутизация / Протоколы' },
            { name: 'SSH', desc: 'Удалённый доступ / Ключи / Туннели' },
            { name: 'Nginx', desc: 'Веб-сервер / Прокси / Конфигурация' },
            { name: 'Docker', desc: 'Образы / Контейнеры / Тома / Сети' },
          ],
        },
        {
          label: 'ПРАКТИКА',
          status: 'ЛАБОРАТОРНЫЙ ОПЫТ',
          items: [
            { name: 'Zabbix', desc: 'Сервер / Агенты / PostgreSQL / Триггеры' },
            {
              name: 'PostgreSQL',
              desc: 'Администрирование / Запросы / Резервные копии',
            },
            { name: 'VMware', desc: 'Виртуальные машины / Снэпшоты / Сети' },
            { name: 'DNS', desc: 'Записи / Зоны / Внутреннее разрешение' },
            { name: 'NFS/SMB', desc: 'Файловый доступ / Монтирование / Права' },
            {
              name: 'Prometheus',
              desc: 'Сбор метрик / Скрейпинг / Экспортёры',
            },
            {
              name: 'Grafana',
              desc: 'Дашборды / Источники данных / Визуализация',
            },
          ],
        },
        {
          label: 'ИЗУЧАЮ',
          status: 'В ПРОЦЕССЕ',
          items: [
            { name: 'Ansible', desc: 'Автоматизация / Playbooks / Inventory' },
            { name: 'CI/CD', desc: 'Пайплайны / Автоматизация / Деплой' },
            {
              name: 'Kubernetes',
              desc: 'Основы / Pods / Services / Deployments',
            },
          ],
        },
        {
          label: 'СЛЕДУЮЩИЙ',
          status: 'ПЛАНИРУЮ',
          items: [
            { name: 'Terraform', desc: 'IaC / Состояние / Провайдеры' },
            { name: 'Облако', desc: 'AWS / GCP / Базовые примитивы' },
            {
              name: 'K8s Advanced',
              desc: 'Сети / Хранилище / Операторы / Helm',
            },
            {
              name: 'Observability',
              desc: 'Трейсинг / Метрики / Логи / Алерты',
            },
          ],
        },
      ],
    },
    lab: {
      sysLabel: 'SYS / 004',
      title: 'КЛЮЧЕВОЙ ПРОЕКТ',
      name: ['LINUX HOMELAB', 'ИНФРАСТРУКТУРА'],
      sub: 'Многоузловая виртуальная Linux-среда для практики сетей, маршрутизации, сервисов, мониторинга и диагностики.',
      stages: [
        {
          id: '01',
          label: 'СЕТЬ',
          title: 'Сетевая основа',
          body: 'Построил изолированную виртуальную сеть и настроил Linux-машину как маршрутизатор между NAT и внутренними хостами.',
          topics: ['VMware', 'NAT', 'Маршрутизация', 'Linux'],
        },
        {
          id: '02',
          label: 'ДОСТУП',
          title: 'Удалённый доступ',
          body: 'Настроил SSH-доступ и аутентификацию по ключам между всеми Linux-хостами виртуальной среды.',
          topics: ['SSH', 'Ключи', 'Администрирование'],
        },
        {
          id: '03',
          label: 'СЕРВИСЫ',
          title: 'Уровень сервисов',
          body: 'Развернул внутренний DNS, Nginx, FTP, SMB, NFS и синхронизацию времени NTP.',
          topics: ['DNS', 'Nginx', 'NFS', 'SMB', 'FTP', 'NTP'],
        },
        {
          id: '04',
          label: 'МОНИТОРИНГ',
          title: 'Стек мониторинга',
          body: 'Развернул Zabbix Server на PostgreSQL и подключил все Linux-хосты как агенты мониторинга с триггерами.',
          topics: ['Zabbix', 'PostgreSQL', 'Агенты', 'Триггеры'],
        },
        {
          id: '05',
          label: 'ДИАГНОСТИКА',
          title: 'Диагностика и восстановление',
          body: 'Диагностировал и устранял проблемы маршрутизации, DNS, фаервола, SSH и сервисов.',
          topics: ['Маршрутизация', 'DNS', 'Фаервол', 'Восстановление'],
        },
      ],
    },
    bg: {
      sysLabel: 'SYS / 005',
      title: ['ОТ ЗАПРОСА', 'ДО СЕРВИСА'],
      statement: ['Понимать приложение.', 'Видеть весь путь запроса.'],
      body: 'Опыт фронтенда помогает связать ошибку в браузере с системой за ней: изучить HTTP-запрос, отличить сбой приложения от сетевой проблемы и проверить, как настройки сборки влияют на деплой.',
      skills: ['HTTP', 'Browser DevTools', 'Настройки сборки', 'Git'],
      note: 'Взгляд разработчика на инфраструктуру',
    },
    profile: {
      title: 'ПРОФИЛЬ',
      id: '001',
      fields: [
        { label: 'ИМЯ', value: 'Алексей' },
        { label: 'ФОКУС', value: 'DevOps' },
        { label: 'ОПЫТ', value: 'Фронтенд-разработка' },
        {
          label: 'ИНТЕРЕСЫ',
          value: 'Linux · Инфраструктура · Автоматизация · Мониторинг',
        },
        { label: 'ЯЗЫКИ', value: 'Русский · Английский' },
        { label: 'СТАТУС', value: 'Открыт к предложениям' },
        { label: 'ОБНОВЛЕНО', value: '2026' },
      ],
    },
    contact: {
      sysLabel: 'SYS / 006',
      title: ['ПОСТРОИМ', 'ЧТО-ТО', 'НАДЁЖНОЕ.'],
      status1: 'СИСТЕМА / ГОТОВА',
      status2: 'СТАТУС / ОТКРЫТ К РАБОТЕ',
      links: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/IwannaBejutser',
        },
        {
          label: 'Email',
          icon: 'mail',
          href: 'mailto:jutserjutserov@gmail.com',
        },
        { label: 'Telegram', icon: 'telegram', href: 'https://t.me/pouuop' },
        { label: 'LinkedIn', icon: 'linkedin', href: '#' },
      ],
    },
  },
};
