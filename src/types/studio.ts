export type PageId =
  | 'home'
  | 'about'
  | 'projects'
  | 'systems'
  | 'services'
  | 'contact';

export type Lang = 'en' | 'ku' | 'ar';
export type Theme = 'dark' | 'light';

export type ProjectCategory =
  | 'all'
  | 'enterprise'
  | 'web'
  | 'cloud'
  | 'mobile'
  | 'ai';

export type SystemCategory =
  | 'all'
  | 'enterprise'
  | 'commerce'
  | 'hospitality'
  | 'cloud'
  | 'sector';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  impactLabel: string;
  impactValue: string;
  stack: string[];
  image?: string;
  liveUrl?: string;
  accentGradient: string;
  featured: boolean;
}

export interface SystemScreenshot {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export interface SystemItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<SystemCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  deploymentTime: string;
  uptimeSla: string;
  modules: string[];
  architectureNote: string;
  accentGradient: string;
  highlights?: Array<{ label: string; value: string }>;
  screenshots?: SystemScreenshot[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconKey: 'code' | 'layers' | 'smartphone' | 'cloud' | 'cpu' | 'palette';
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  project: string;
  category: string;
  location: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  topic: string;
  budget: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}
