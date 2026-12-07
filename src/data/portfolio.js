export const portfolioData = {
  profile: {
    name: '[YOUR NAME]',
    tagline: '[One line on what you build and what you care about]',
    photoLabel: 'Your photo',
    socialLinks: [
      { label: 'GitHub ↗', href: '#' },
      { label: 'X ↗', href: '#' },
      { label: 'LinkedIn ↗', href: '#' },
      { label: 'Email ↗', href: '#' },
      { label: 'Telegram ↗', href: '#' },
    ],
    channels: {
      prefix: 'I also run a ',
      telegram: { label: 'Telegram', href: '#' },
      middle: ' and a ',
      youtube: { label: 'YouTube', href: '#' },
      suffix: ' channel.',
    },
    resume: {
      label: 'Download resume (PDF) ↓',
      href: '#',
    },
  },

  technologies: [
    { id: 'javascript', label: 'JavaScript' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'react', label: 'React' },
    { id: 'nodejs', label: 'Node.js' },
    { id: 'mysql', label: 'MySQL' },
  ],

  projects: [
    {
      id: 'finance-erp',
      title: 'Finance & ERP Management System',
      sample: false,
      description:
        '[Two lines on the problem it solves, who uses it and what you built.]',
      screenshotLabel: 'Project screenshot',
      githubHref: '#',
      githubAriaLabel: 'Finance and ERP source on GitHub',
      stack: [
        { id: 'javascript', label: 'JavaScript' },
        { id: 'react', label: 'React' },
        { id: 'typescript', label: 'TypeScript' },
        { id: 'mysql', label: 'MySQL' },
      ],
    },
    {
      id: 'telegram-expense-bot',
      title: 'Telegram Expense Bot',
      sample: true,
      description:
        'A chat bot that logs daily spending from a single message and sends a weekly summary.',
      screenshotLabel: 'Project screenshot',
      githubHref: '#',
      githubAriaLabel: 'Telegram Expense Bot source on GitHub',
      stack: [
        { id: 'nodejs', label: 'Node.js' },
        { id: 'mysql', label: 'MySQL' },
        { id: 'telegram', label: 'Telegram API' },
      ],
    },
    {
      id: 'team-task-board',
      title: 'Team Task Board',
      sample: true,
      description:
        'A drag-and-drop kanban board for small teams, with shared boards and live updates.',
      screenshotLabel: 'Project screenshot',
      githubHref: '#',
      githubAriaLabel: 'Team Task Board source on GitHub',
      stack: [
        { id: 'react', label: 'React' },
        { id: 'typescript', label: 'TypeScript' },
        { id: 'nodejs', label: 'Node.js' },
      ],
    },
  ],

  moreProjectsLink: {
    label: 'See more on GitHub →',
    href: '#',
  },

  experience: [
    {
      id: 'zemenay-tech',
      badge: 'Z',
      badgeVariant: 'square',
      org: 'Zemenay Tech →',
      orgHref: '#',
      role: 'Full Stack Developer Intern · Jun 2025 – Sep 2025',
      bullets: [
        '[What you built or owned]',
        '[A result, tool or skill you picked up]',
      ],
    },
  ],

  education: [
    {
      id: 'bahir-dar-university',
      badge: 'Logo',
      badgeVariant: 'circle',
      org: 'Bahir Dar University →',
      orgHref: '#',
      role: 'BSc in Computer Science · 2022 – 2026',
      bullets: [
        '[Thesis, focus area or coursework]',
        '[Award, society or notable project]',
      ],
    },
  ],

  footer: {
    title: 'Got an idea worth building?',
    subtitle: "Tell me about it. Drop me a line and I'll get back to you.",
    emailLabel: '[your@email.com] ↗',
    emailHref: 'mailto:your@email.com',
    socialLinks: [
      { label: 'GitHub ↗', href: '#' },
      { label: 'X ↗', href: '#' },
      { label: 'LinkedIn ↗', href: '#' },
      { label: 'Telegram ↗', href: '#' },
    ],
    copyright: '© 2026 [YOUR NAME]',
  },
};
