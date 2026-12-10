export const portfolioData = {
  profile: {
    name: 'Newton Yetsedaw',
    tagline: 'Computer Science graduate and full stack developer who builds finance, business and management systems, and web apps of any size, made to scale as your business grows. Open to full-time roles and freelance projects.',
    photoLabel: 'Your photo',
    socialLinks: [
      { id: 'github', label: 'GitHub ↗', href: 'https://github.com/NewtonY-dev' },
      { id: 'x', label: 'X ↗', href: '#' },
      { id: 'linkedin', label: 'LinkedIn ↗', href: '#' },
      { id: 'email', label: 'Email ↗', href: 'yetsedawn@gmail.com' },
      { id: 'telegram', label: 'Telegram ↗', href: 'https://t.me/MrNewborn' },
    ],
    channels: {
      prefix: 'I also run a ',
      telegram: { label: 'Telegram', href: 'https://t.me/Mr_Newborn' },
      middle: ' and a ',
      youtube: { label: 'YouTube', href: 'https://www.youtube.com/@newtonyetsedaw' },
      suffix: ' channel.',
    },
    resume: {
      label: 'Download resume (PDF) ↓',
      href: '#',
    },
  },

  technologies: [
    { id: 'react', label: 'React' },
    { id: 'javascript', label: 'JavaScript (ES6+)' },
    { id: 'html5', label: 'HTML5' },
    { id: 'css3', label: 'CSS3' },
    { id: 'bootstrap', label: 'Bootstrap' },
    { id: 'redux', label: 'Redux' },
    { id: 'context-api', label: 'Context API' },
    { id: 'nodejs', label: 'Node.js' },
    { id: 'express', label: 'Express.js' },
    { id: 'rest-apis', label: 'REST APIs' },
    { id: 'jwt-oauth', label: 'JWT/OAuth' },
    { id: 'stripe-api', label: 'Stripe API' },
    { id: 'mysql', label: 'MySQL' },
    { id: 'mongodb', label: 'MongoDB' },
    { id: 'postgresql', label: 'PostgreSQL' },
    { id: 'git', label: 'Git' },
    { id: 'github', label: 'GitHub' },
    { id: 'ci-cd', label: 'CI/CD (GitHub Actions)' },
    { id: 'firebase', label: 'Firebase' },
    { id: 'aws', label: 'AWS' },
    { id: 'vercel', label: 'Vercel' },
    { id: 'netlify', label: 'Netlify' },
    { id: 'postman', label: 'Postman' },
  ],

  projects: [
    {
      id: 'finance-erp',
      title: 'Finance & ERP Management System',
      description:
        'One system for tracking finances and running daily business operations.',
      bullets: [
        'Dashboards for income and expenses',
        'Role-based access for staff',
      ],
      screenshotLabel: '/image/project-1.png',
      repoUrl: 'https://github.com/yonas-tesera/finance_erp',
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
      screenshotLabel: '/image/project-2.png',
      repoUrl: '#',
      stack: [
  { id: 'nestjs', label: 'NestJS' },
  { id: 'nodedotjs', label: 'Node.js' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'react', label: 'React' },
  { id: 'vite', label: 'Vite' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'sequelize', label: 'Sequelize' },
  { id: 'tailwindcss', label: 'Tailwind CSS' },
  { id: 'reactrouter', label: 'React Router' },
  { id: 'eslint', label: 'ESLint' },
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
      screenshotLabel: '/image/project-3.png',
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
      badge: '/image/zemenay-tech-logo.png',
      badgeVariant: 'square',
      org: 'Zemenay Tech →',
      orgHref: 'https://zemenaytech.com/',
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
      badge: '/image/bdu-logo.png',
      badgeVariant: 'circle',
      org: 'Bahir Dar University →',
      orgHref: 'https://www.bdu.edu.et',
      role: 'BSc in Computer Science · 2022 – 2026',
      bullets: [
        'Built a strong foundation in data structures, algorithms, object-oriented programming, database design, and software engineering through coursework and practical projects.',
        'Applied academic knowledge to real-world software projects, collaborating with teams to solve problems, communicate technical ideas, and deliver practical solutions.',
      ],
    },
  ],

  footer: {
    title: 'Got an idea worth building?',
    subtitle: "Tell me about it. Drop me a line and I'll get back to you.",
    emailLabel: 'yetsedawn@gmail.com ↗',
    emailHref: 'mailto:yetsedawn@email.com',
  },
};
