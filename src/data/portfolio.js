export const portfolioData = {
  profile: {
    name: 'Newton Yetsedaw',
    tagline: '[One line on what you build and what you care about]',
    photoLabel: 'Your photo',
    socialLinks: [
      { id: 'github', label: 'GitHub ↗', href: 'https://github.com/NewtonY-dev' },
      { id: 'x', label: 'X ↗', href: '#' },
      { id: 'linkedin', label: 'LinkedIn ↗', href: '#' },
      { id: 'email', label: 'Email ↗', href: 'yetsedawn@gmail.com' },
      { id: 'telegram', label: 'Telegram ↗', href: '#' },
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
      description:
        'One system for tracking finances.',
      bullets: [
        'Dashboards for income and expenses',
        'Role-based access for staff',
      ],
      screenshotLabel: 'Project screenshot',
      repoUrl: '#',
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
      description:
        'A Telegram bot for tracking daily expenses without opening an app.',
      bullets: [
        'Logs spending from one chat message',
        'Sends a weekly spending summary',
      ],
      screenshotLabel: 'Project screenshot',
      repoUrl: '#',
      stack: [
        { id: 'nodejs', label: 'Node.js' },
        { id: 'mysql', label: 'MySQL' },
        { id: 'telegram', label: 'Telegram API' },
      ],
    },
    {
      id: 'team-task-board',
      title: 'Team Task Board',
      description:
        'A kanban board for small teams to plan and track work together.',
      bullets: [
        'Drag and drop cards between columns',
        'Shared boards with live updates',
      ],
      screenshotLabel: 'Project screenshot',
      repoUrl: '#',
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
  },
};
