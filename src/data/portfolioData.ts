import { Project, SkillCategory, ExperienceItem, ServiceItem } from '../types';

export const PROFILE_DATA = {
  name: 'Aarav Mehta',
  role: 'Full-Stack Developer',
  tagline: 'Building thoughtful digital experiences.',
  location: 'New Delhi, India',
  demoEmail: 'hello@aaravmehta.demo',
  demoPhone: '+91 98123 45670',
  rawPhone: '919812345670',
  whatsappMessage: 'Hi Aarav, I saw your portfolio and would like to discuss a project!',
  bio: [
    "I am a passionate Full-Stack Developer based in New Delhi, India, with 4+ years of practical engineering experience building resilient web applications, distributed APIs, and performant user interfaces.",
    "My philosophy centers on clean architecture, intuitive UX, and maintainable TypeScript codebases. Whether designing end-to-end relational database schemas or refining sub-100ms micro-interactions, I treat software craftsmanship with rigorous care.",
    "When I am not shipping products, I experiment with developer tooling, optimize web performance metrics, and contribute to open-source developer ecosystems."
  ],
  stats: [
    { label: 'Production Apps Shipped', value: '14+' },
    { label: 'Years Experience', value: '4+' },
    { label: 'Code Quality Benchmark', value: '99.8%' },
    { label: 'Clean Code Commitment', value: '100%' }
  ],
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com'
  }
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend & UI Engineering',
    iconName: 'Layout',
    skills: [
      {
        name: 'HTML & Semantic Web',
        level: 'Core',
        experienceYears: 4,
        description: 'Semantic markup, accessibility (a11y WCAG 2.1 AA), modern DOM APIs, and SEO optimization.',
        tags: ['HTML5', 'Semantic HTML', 'ARIA', 'SEO']
      },
      {
        name: 'CSS & Modern Styling',
        level: 'Core',
        experienceYears: 4,
        description: 'Responsive CSS Grid, Flexbox, Tailwind CSS, fluid typography, and hardware-accelerated animations.',
        tags: ['Tailwind CSS', 'CSS Grid', 'Flexbox', 'Animations']
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'Core',
        experienceYears: 4,
        description: 'Modern asynchronous workflows, closures, Event Loop mastery, typed interfaces, and clean modular code.',
        tags: ['ES6+', 'TypeScript', 'Async/Await', 'DOM APIs']
      },
      {
        name: 'React Ecosystem',
        level: 'Core',
        experienceYears: 4,
        description: 'Component architecture, custom hooks, context state management, performance memoization, and Vite.',
        tags: ['React 18/19', 'Hooks', 'State Management', 'Vite']
      }
    ]
  },
  {
    category: 'Backend & Server Systems',
    iconName: 'Server',
    skills: [
      {
        name: 'Node.js & Runtime APIs',
        level: 'Core',
        experienceYears: 4,
        description: 'High-throughput asynchronous servers, RESTful microservices, event emitters, streams, and middleware.',
        tags: ['Node.js', 'Express', 'REST APIs', 'Middleware']
      },
      {
        name: 'Python',
        level: 'Advanced',
        experienceYears: 3,
        description: 'Data transformation pipelines, automation scripting, FastAPI microservices, and backend integrations.',
        tags: ['Python 3', 'FastAPI', 'Data Scripts', 'Automation']
      },
      {
        name: 'Databases (SQL & NoSQL)',
        level: 'Core',
        experienceYears: 4,
        description: 'Relational data modeling with PostgreSQL, indexing strategies, Firestore document schemas, and queries.',
        tags: ['PostgreSQL', 'Firestore', 'Data Modeling', 'Indexing']
      },
      {
        name: 'Git & Version Control',
        level: 'Core',
        experienceYears: 4,
        description: 'Branching architectures, code reviews, semantic versioning, interactive rebase, and CI/CD pipelines.',
        tags: ['Git', 'GitHub', 'CI/CD', 'Release Workflows']
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'pulse-commerce',
    title: 'Pulse Commerce',
    tagline: 'High-Performance Modern E-Commerce Platform',
    category: 'Full-Stack',
    isFeatured: true,
    visualType: 'ecommerce',
    description: 'An enterprise-grade headless commerce storefront engineered with React, Node.js, and PostgreSQL. Features instant catalog filtering, dynamic cart calculation, and simulated checkout flows with real-time stock validations.',
    problemSolved: 'Legacy monolithic e-commerce engines suffered from sluggish 3.8s page loads and high checkout drop-offs. Pulse Commerce was architected with optimistic UI updates and instant sub-200ms catalog queries.',
    myRole: 'Lead Full-Stack Developer — Designed database schema, built the checkout API endpoints, implemented the shopping cart state machine, and created the responsive frontend layout.',
    challenges: [
      'Managing distributed inventory lock states during peak cart additions without degrading read performance.',
      'Optimizing bundle size and caching image assets for fluid mobile catalog browsing.'
    ],
    keyFeatures: [
      'Real-time multi-currency catalog search & category filtering',
      'Optimistic state cart with discount calculations and persistence',
      'Secure mock payment gateway flow with live status feedback',
      'Server-side validation preventing out-of-stock checkouts'
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Vite'],
    architectureOverview: 'Client-side SPA connected to an Express REST API backend, backed by PostgreSQL connection pooling and structured transaction isolation.',
    liveDemoUrl: 'https://demo-pulsecommerce.sitevia.dev',
    githubUrl: 'https://github.com/aaravmehta/pulse-commerce',
    codeSnippets: [
      {
        fileName: 'useCartStore.ts',
        language: 'typescript',
        description: 'Reactive Cart State Engine with optimistic pricing updates and localStorage synchronizer.',
        code: `import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pulse_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pulse_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Omit<CartItem, 'quantity'>) => {
    setItems(current => {
      const exists = current.find(item => item.id === product.id);
      if (exists) {
        return current.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return { items, addItem, subtotal };
}`
      },
      {
        fileName: 'orderValidation.controller.ts',
        language: 'typescript',
        description: 'Backend route handler verifying inventory limits before triggering invoice generation.',
        code: `import { Request, Response } from 'express';

export async function processCheckout(req: Request, res: Response) {
  const { cartItems, customerInfo } = req.body;

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart cannot be empty' });
  }

  // Verify stock inventory integrity
  for (const item of cartItems) {
    const stockAvailable = await checkStock(item.id);
    if (stockAvailable < item.quantity) {
      return res.status(409).json({
        error: \`Insufficient stock for \${item.name}. Available: \${stockAvailable}\`
      });
    }
  }

  const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  return res.status(200).json({
    status: 'success',
    orderId,
    timestamp: new Date().toISOString()
  });
}`
      }
    ]
  },
  {
    id: 'flow-kanban',
    title: 'Flow Kanban',
    tagline: 'Collaborative Agile Task Management Workspace',
    category: 'Frontend',
    isFeatured: true,
    visualType: 'kanban',
    description: 'A responsive agile sprint board with column workflow management, tag filters, task priority metrics, and markdown task descriptions.',
    problemSolved: 'Team members needed an ultra-lightweight project management tool without bloated loading times or complicated setup requirements.',
    myRole: 'Frontend Architect — Implemented board state transitions, keyboard navigation accessibility, column state persistence, and responsive UI.',
    challenges: [
      'Preventing unnecessary re-renders across task columns during rapid drag and update operations.',
      'Providing an accessible keyboard fallback for task re-ordering.'
    ],
    keyFeatures: [
      'Multi-column sprint board (Backlog, In Progress, Review, Completed)',
      'Priority badge classification (High, Medium, Low)',
      'Live task search and tag-based filtration',
      'Local state persistence across sessions'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
    architectureOverview: 'Component-based state management leveraging immutable state transformations and granular memoization for smooth 60fps card moves.',
    liveDemoUrl: 'https://demo-flowkanban.sitevia.dev',
    githubUrl: 'https://github.com/aaravmehta/flow-kanban',
    codeSnippets: [
      {
        fileName: 'boardReducer.ts',
        language: 'typescript',
        description: 'Deterministic state machine for handling task status transitions and column moves.',
        code: `export type TaskStatus = 'backlog' | 'in_progress' | 'review' | 'done';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: 'high' | 'medium' | 'low';
}

export function moveTask(tasks: Task[], taskId: string, newStatus: TaskStatus): Task[] {
  return tasks.map(task => {
    if (task.id === taskId) {
      return { ...task, status: newStatus, updatedAt: new Date().toISOString() };
    }
    return task;
  });
}`
      }
    ]
  },
  {
    id: 'nexus-api-hub',
    title: 'Nexus API Gateway & Analytics',
    tagline: 'Microservices Gateway & Telemetry Dashboard',
    category: 'Backend / CLI',
    isFeatured: true,
    visualType: 'api-hub',
    description: 'A developer telemetry and request monitoring hub built in Node.js and Python. Captures upstream API health metrics, rate limit utilization, and JSON payload logs.',
    problemSolved: 'Engineering teams lacked unified real-time visibility into internal API error spikes and latency bottlenecks across microservices.',
    myRole: 'Backend Developer — Built Python data collectors, Node.js API gateway proxy, and interactive telemetry overview interface.',
    challenges: [
      'Aggregating high-frequency request telemetry without adding upstream latency overhead.',
      'Parsing variable response schemas safely into standard metric counters.'
    ],
    keyFeatures: [
      'Upstream service health heartbeat monitoring (99.98% uptime tracker)',
      'Rate-limiting middleware with token bucket algorithm',
      'Live request latency waterfall metrics',
      'Structured JSON log inspector'
    ],
    techStack: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    architectureOverview: 'Python collector microservice streaming metrics via async queues into a Node.js dashboard backend with PostgreSQL time-series indexing.',
    liveDemoUrl: 'https://demo-nexusapi.sitevia.dev',
    githubUrl: 'https://github.com/aaravmehta/nexus-api-hub',
    codeSnippets: [
      {
        fileName: 'rateLimiter.ts',
        language: 'typescript',
        description: 'Sliding window rate-limiter middleware protecting endpoints against burst floods.',
        code: `import { Request, Response, NextFunction } from 'express';

const requestLog = new Map<string, number[]>();
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100;

export function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(time => now - time < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      error: 'Rate limit exceeded. Try again in 60 seconds.'
    });
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  next();
}`
      }
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Full-Stack Developer',
    company: 'Apex Digital Labs',
    location: 'New Delhi, India',
    period: '2022 — Present',
    isCurrent: true,
    summary: 'Lead development of client web applications, cloud-hosted microservices, and internal developer tooling.',
    responsibilities: [
      'Architected and delivered 8+ production web applications using React, TypeScript, and Node.js with 99.9% uptime.',
      'Refactored legacy REST APIs into modular microservices, reducing average response latency by 38%.',
      'Engineered PostgreSQL schema migrations, query indexes, and connection pool configurations for high-volume transactions.',
      'Collaborated directly with UI designers and product managers to ensure accessible, responsive experiences across devices.'
    ],
    technologiesUsed: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Git', 'Docker'],
    keyOutcome: 'Improved client platform checkout conversion by 24% through sub-second page performance optimization.'
  },
  {
    id: 'exp-2',
    role: 'Frontend Software Engineer',
    company: 'Nexus Software Systems',
    location: 'New Delhi, India',
    period: '2020 — 2022',
    isCurrent: false,
    summary: 'Developed responsive user interfaces, dashboard analytics modules, and reusable design system component libraries.',
    responsibilities: [
      'Built 35+ reusable UI components with strict TypeScript types and comprehensive unit test coverage.',
      'Integrated real-time WebSocket telemetry charts and data visualizations for analytical reporting.',
      'Collaborated with QA engineers to eliminate visual regression bugs and achieve WCAG 2.1 AA accessibility compliance.'
    ],
    technologiesUsed: ['JavaScript', 'React', 'HTML5', 'CSS3', 'REST APIs', 'Git'],
    keyOutcome: 'Delivered an enterprise dashboard adopted by 50,000+ monthly active users.'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Full-Stack Web App Development',
    iconName: 'Layers',
    shortDesc: 'End-to-end web applications engineered from responsive frontend to scalable backend and database.',
    deliverables: [
      'Modern React / TypeScript user interface',
      'Secure Node.js / Express RESTful API backend',
      'PostgreSQL or Firestore database schema modeling',
      'Automated testing & deployment preparation'
    ],
    idealFor: 'Startups, SaaS products, and businesses needing a custom web application ready for production.',
    techHighlight: ['React', 'Node.js', 'TypeScript', 'PostgreSQL']
  },
  {
    id: 'srv-2',
    title: 'Frontend Architecture & UI Engineering',
    iconName: 'Layout',
    shortDesc: 'Polished, responsive, and accessible interfaces with pixel-perfect design system implementation.',
    deliverables: [
      'Accessible semantic HTML & Tailwind styling',
      'Modular custom hooks and state management',
      'Micro-interactions and performance optimization',
      'Cross-browser and mobile responsive testing'
    ],
    idealFor: 'Teams with existing backends seeking modern, high-performance UI/UX.',
    techHighlight: ['React', 'Tailwind CSS', 'TypeScript', 'Vite']
  },
  {
    id: 'srv-3',
    title: 'Backend API & Database Design',
    iconName: 'Database',
    shortDesc: 'Robust API endpoints, authentication flows, and structured database architectures.',
    deliverables: [
      'RESTful & GraphQL API endpoint design',
      'Relational database indexing and query optimization',
      'JWT/Session-based authentication and validation',
      'Comprehensive API documentation'
    ],
    idealFor: 'Projects requiring secure, fast server infrastructure and reliable data handling.',
    techHighlight: ['Node.js', 'Python', 'PostgreSQL', 'Git']
  }
];
