// ─── Central Portfolio Data ───────────────────────────────────

export const personalInfo = {
  name: 'Mubarak',
  title: 'Front-End Developer & UI Engineer',
  roles: ['Front-End Developer', 'React Developer', 'Software Tester', 'UI Engineer'],
  tagline: 'I design and engineer premium, high-performance web applications with a focus on code quality, testing, and modern design semantics.',
  email: 'mubarak.contact@example.com',
  phone: '+92 300 0000000',
  location: 'Pakistan',
  github: 'https://github.com/mubarak182004',
  linkedin: 'https://linkedin.com/in/mubarak',
  twitter: 'https://twitter.com/mubarak',
  resumeUrl: '#',
  availability: 'Available for hire',
};

export const stats = [
  { value: 12, label: 'Projects Completed', icon: 'FiCheckCircle', suffix: '+' },
  { value: 15, label: 'Technologies Learned', icon: 'FiCode', suffix: '+' },
  { value: 3, label: 'Certifications', icon: 'FiAward', suffix: '' },
  { value: 1, label: 'Year Experience', icon: 'FiBriefcase', suffix: '+' },
];

export const skills = {
  'Frontend Development': [
    { name: 'HTML5', level: 'Expert', desc: 'Semantic HTML, SEO markup structure, web accessibility standards.', icon: '🌐' },
    { name: 'CSS3', level: 'Expert', desc: 'Flexbox, CSS Grid, Custom Variables, complex layout structures.', icon: '🎨' },
    { name: 'JavaScript (ES6+)', level: 'Advanced', desc: 'Asynchronous event patterns, modern ES standards, dynamic functional code.', icon: '⚡' },
  ],
  'React Ecosystem': [
    { name: 'React.js', level: 'Advanced', desc: 'Component architecture, custom state management hooks, dynamic renders.', icon: '⚛️' },
    { name: 'React Router DOM', level: 'Advanced', desc: 'Nested routes, layout nesting, active link states, scroll restoration.', icon: '🛣️' },
    { name: 'Framer Motion', level: 'Advanced', desc: 'Smooth spring dynamics, stagger reveals, dynamic transition presets.', icon: '🎞️' },
  ],
  'Software Testing': [
    { name: 'Manual Testing', level: 'Expert', desc: 'Exploratory testing, system integration cycles, bug tracking.', icon: '🔍' },
    { name: 'Bug Reporting', level: 'Expert', desc: 'Writing regression steps, identifying severity, tracking resolution lifecycle.', icon: '🐛' },
    { name: 'Test Case Design', level: 'Advanced', desc: 'Structuring test parameters, testing boundaries, equivalence partitioning.', icon: '📋' },
    { name: 'UI/UX Verification', level: 'Advanced', desc: 'Ensuring alignment checks, fluid sizing, cross-platform adaptability.', icon: '✅' },
  ],
  'Developer Tools': [
    { name: 'Git & GitHub', level: 'Advanced', desc: 'Version control branch strategies, merge resolutions, team reviews.', icon: '🐙' },
    { name: 'VS Code', level: 'Expert', desc: 'Clean environments setup, debugging extensions, productivity workflows.', icon: '💻' },
    { name: 'Chrome DevTools', level: 'Advanced', desc: 'JavaScript diagnostics, DOM inspection, networking performance audits.', icon: '🔧' },
    { name: 'npm & Vite', level: 'Advanced', desc: 'Dependency resolutions, bundle size tuning, high-speed dev builds.', icon: '📦' },
  ],
  'UI Engineering': [
    { name: 'PrimeReact', level: 'Advanced', desc: 'Rich component library overlays, semantic theme integration, custom styling.', icon: '🔷' },
    { name: 'Tailwind CSS', level: 'Advanced', desc: 'Modern utility layout design, theme parameters mapping, custom gradients.', icon: '💨' },
    { name: 'Figma Translation', level: 'Advanced', desc: 'Translating dynamic visual mockups into fully-responsive React components.', icon: '🎯' },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    category: 'Frontend',
    description: 'A comprehensive admin dashboard for managing products, orders, analytics, and customers with real-time charts and a fully responsive layout.',
    longDescription: 'Built a full-featured e-commerce admin panel using React.js and PrimeReact. Features include interactive sales charts, order management tables with filtering and sorting, product catalog management, and a real-time notifications panel.',
    image: null,
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    techStack: ['React.js', 'PrimeReact', 'Chart.js', 'CSS Modules', 'REST API'],
    features: ['Real-time sales analytics dashboard', 'Product catalog with CRUD operations', 'Order management with status tracking', 'Responsive design across all devices', 'Dark and light mode support'],
    challenges: 'Integrating multiple data visualization components with real-time API updates while maintaining smooth performance.',
    solution: 'Implemented debounced API calls, memoized chart components, and virtualized large data tables for optimal rendering.',
    github: 'https://github.com/mubarak182004',
    demo: '#',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    category: 'Frontend',
    description: 'A world-class, animated personal portfolio built with React, Framer Motion, and Tailwind CSS featuring a stunning glassmorphic design.',
    longDescription: 'This very portfolio website — crafted with premium animations, scroll-reveal effects, dark/light mode, and a fully responsive layout that showcases skills, projects, and professional journey.',
    image: null,
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    techStack: ['React.js', 'Framer Motion', 'Tailwind CSS', 'PrimeReact', 'React Router'],
    features: ['Smooth scroll-reveal animations', 'Dark / Light mode with persistence', 'Interactive skills visualization', 'Filterable project showcase', 'Contact form with validation'],
    challenges: 'Coordinating complex stagger animations across multiple sections without layout jank or performance drops.',
    solution: 'Used Framer Motion\'s viewport detection with once: true to trigger animations only when sections enter view, preventing re-renders.',
    github: 'https://github.com/mubarak182004',
    demo: '#',
  },
  {
    id: 3,
    title: 'Bug Tracker & Test Suite',
    category: 'Testing',
    description: 'A professional bug tracking and test management application for organizing test cases, reporting defects, and tracking software quality metrics.',
    longDescription: 'Developed a systematic bug tracking platform with test case management, defect lifecycle tracking, severity classification, and reporting dashboards. Designed to streamline QA workflows for small to mid-size development teams.',
    image: null,
    gradient: 'from-rose-500 via-pink-500 to-orange-500',
    techStack: ['React.js', 'JavaScript', 'CSS3', 'Local Storage', 'PrimeReact'],
    features: ['Test case creation and management', 'Bug lifecycle tracking (Open → Resolved)', 'Severity and priority classification', 'Project-level dashboard with metrics', 'Export reports as JSON'],
    challenges: 'Building a robust state management system without external backend for storing complex relational data.',
    solution: 'Implemented a normalized Local Storage schema with helper utilities for CRUD operations and cross-entity queries.',
    github: 'https://github.com/mubarak182004',
    demo: '#',
  },
];

export const strengths = [
  { icon: '🎯', title: 'Attention to Detail', desc: 'Pixel-perfect implementation of designs with precise spacing, typography, and color accuracy.' },
  { icon: '🚀', title: 'Performance-First', desc: 'Optimizing every component for fast rendering, minimal bundle size, and smooth animations.' },
  { icon: '🔍', title: 'QA Mindset', desc: 'Dual background in development and testing ensures code quality and reliability from the start.' },
  { icon: '📱', title: 'Mobile-First', desc: 'Building responsive layouts that feel native on every device from 320px to 4K screens.' },
];
