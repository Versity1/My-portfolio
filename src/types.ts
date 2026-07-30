export type TechCategory = 
  | 'All'
  | 'Backend'
  | 'Frontend'
  | 'DevOps'
  | 'Cloud'
  | 'Databases'
  | 'AI'
  | 'Testing'
  | 'Security'
  | 'Architecture';

export interface TechSkill {
  id: string;
  name: string;
  category: TechCategory;
  iconName: string;
  description: string;
  experienceLevel: 'Expert' | 'Advanced' | 'Proficient';
  yearsUsing: number;
  featured?: boolean;
  color: string; // Tailored accent color class name
}

export interface EnterpriseProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Enterprise SaaS' | 'FinTech' | 'Cloud Security' | 'EdTech' | 'AI Systems' | 'PropTech';
  badge: string;
  description: string;
  problemSolved: string;
  architectureSummary: string;
  challenges: string[];
  features: string[];
  metrics: {
    label: string;
    value: string;
    change: string;
    icon: string;
  }[];
  techStack: string[];
  role: string;
  featured: boolean;
  image: string; // Clean SVG visual blueprint or photo mockup
  liveDemoUrl?: string;
  githubUrl?: string;
  caseStudy: {
    executiveSummary: string;
    systemDiagramText: string;
    apiSampleSnippet: string;
    benchmarks: { name: string; score: string; note: string }[];
    architectureHighlights: string[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Leadership';
  logoText: string;
  logoBg: string;
  summary: string;
  responsibilities: string[];
  keyImpact: string[];
  technologies: string[];
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  iconName: string;
  color: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  featured?: boolean;
  contentMarkdown: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl: string;
  iconName: string;
  skillsValidated: string[];
  badgeColor: string;
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  year: string;
  category: 'Speaking' | 'Hackathon' | 'Mentoring' | 'Open Source';
  description: string;
  impact: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  linkedInUrl?: string;
}

export interface PinnedRepo {
  id: string;
  name: string;
  description: string;
  stars: number;
  forks: number;
  primaryLanguage: string;
  languageColor: string;
  tags: string[];
  githubUrl: string;
  codeSnippet: string;
}

export type AccentTheme = 'indigo' | 'emerald' | 'sky' | 'amber' | 'violet';
