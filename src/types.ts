export type ActivePage =
  | 'home'
  | 'about'
  | 'industry'
  | 'products'
  | 'projects'
  | 'testimonials'
  | 'resources'
  | 'blog'
  | 'brochures'
  | 'videos'
  | 'quiz'
  | 'contact'
  | 'orion-dash';

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image: string;
  challenges: string[];
  solutions: string[];
  benefits: string[];
}

export interface ProductItem {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  iconName: string;
  image: string;
  features: string[];
  specs: { label: string; value: string }[];
  useCases: string[];
  mockupInfo: string;
  beforeImg: string;
  afterImg: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  image: string;
  year: string;
  location: string;
  description: string;
  scope: string[];
  metrics: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  reviewText: string;
  category: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  fileSize: string;
  pages: number;
  description: string;
  category: string;
  downloadCount: number;
  image?: string;
}
