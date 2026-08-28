export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend / CLI';
  description: string;
  problemSolved: string;
  myRole: string;
  challenges: string[];
  keyFeatures: string[];
  techStack: string[];
  architectureOverview: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
  visualType: 'ecommerce' | 'kanban' | 'api-hub';
  codeSnippets: {
    fileName: string;
    language: string;
    code: string;
    description: string;
  }[];
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: {
    name: string;
    level: 'Core' | 'Advanced' | 'Proficient';
    experienceYears: number;
    description: string;
    tags: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  technologiesUsed: string[];
  keyOutcome: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  deliverables: string[];
  idealFor: string;
  techHighlight: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
