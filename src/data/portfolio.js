export const portfolioData = {
  profile: {
    name: 'Newton Yetsedaw',
    tagline: 'Computer Science graduate and full stack developer who builds finance, business and management systems, and web apps of any size, made to scale as your business grows. Open to full-time roles and freelance projects.',
    photoLabel: 'Your photo',
    socialLinks: [
      { id: 'github', label: 'GitHub ↗', href: 'https://github.com/NewtonY-dev' },
      { id: 'x', label: 'X ↗', href: '#' },
      { id: 'linkedin', label: 'LinkedIn ↗', href: '#' },
      { id: 'email', label: 'Email ↗', href: 'mailto:yetsedawn@gmail.com' },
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
        'A financial management system designed for private colleges to streamline student fee collection, financial record management, budget oversight, and approval workflows.',
      bullets: [
        'Contributed to the finance record approval workflow, implementing approval tracking, audit details, and notifications to admins and accountants upon submission, approval, or rejection.',
        'Developed category-based spending limits and an overdue fee tracker to improve budget control and monitor outstanding student payments.',
      ],
      screenshotLabel: '/image/project-1.png',
      repoUrl: 'https://github.com/yonas-tesera/finance_erp',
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
      id: 'project-management-system',
      title: 'Project Management System',
      description:
        'A project management platform that helps teams organize projects, assign tasks, track progress, and collaborate through task discussions and document sharing.',
      bullets: [
        'Built task management workflows covering task assignment, status tracking, and threaded comments, with distinct capabilities for Project Managers and Team Members.',
        'Implemented role-based access control and project ownership checks across the frontend and backend to prevent unauthorized project and task operations.',
      ],
      screenshotLabel: '/image/project-2.png',
      repoUrl: 'https://github.com/NewtonY-dev/project-management-system',
      stack: [
        { id: 'nodedotjs', label: 'Node.js' },
        { id: 'express', label: 'Express.js' },
        { id: 'mysql', label: 'MySQL' },
        { id: 'react', label: 'React' },
        { id: 'vite', label: 'Vite' },
        { id: 'reactrouter', label: 'React Router DOM' },
        { id: 'google', label: 'Google OAuth' },
        { id: 'jsonwebtokens', label: 'JWT' },
        { id: 'eslint', label: 'ESLint' },
      ],
    },
    {
      id: 'mindarena',
      title: 'MindArena',
      description:
        'A gamified learning platform that helps school students practice questions by grade and subject, receive instant feedback, and track their learning progress.',
      bullets: [
        'Contributed to building core learning features, including question practice, performance tracking, and class leaderboards.',
        'Collaborated with two developers in a 48-hour campus hackathon, helping plan and prioritize the MVP and deliver the final demo.',
      ],
      screenshotLabel: '/image/project-3.png',
      repoUrl: 'https://github.com/NewtonY-dev/MindArena',
      stack: [
        { id: 'react', label: 'React' },
        { id: 'react-router', label: 'React Router DOM' },
        { id: 'vite', label: 'Vite' },
        { id: 'lucide', label: 'Lucide React' },
        { id: 'socket-io', label: 'Socket.IO' },
        { id: 'eslint', label: 'ESLint' },
        { id: 'nodejs', label: 'Node.js' },
        { id: 'express', label: 'Express.js' },
        { id: 'mysql', label: 'MySQL' },
        { id: 'dotenv', label: 'Dotenv' },
        { id: 'nodemon', label: 'Nodemon' },
        { id: 'jsonwebtoken', label: 'JSON Web Tokens (JWT)' },
        { id: 'google-gemini', label: 'Google Gemini API' },
        { id: 'npm', label: 'npm' },
      ]
    },
  ],

  moreProjectsLink: {
    label: 'See more on GitHub →',
    href: 'https://github.com/NewtonY-dev?tab=repositories',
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
        'Contributed to ongoing development by building React UI components, developing Node.js APIs, and integrating MySQL databases.',
        'Collaborated with developers and independently handled assigned tasks, translating requirements into working features.',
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
