export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'mobile' | 'design' | 'ai';
  imageUrl: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  timeline: string;
  highlights: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  email: string;
  telegram?: string;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number }[];
}

export interface PortfolioData {
  name: string;
  title: string;
  subTitle: string;
  bio: string;
  aboutQuote: string;
  avatarUrl: string;
  cvUrl?: string;
  status: 'Online' | 'Busy' | 'Offline' | 'Away';
  socials: SocialLinks;
  skills: SkillCategory[];
  projects: Project[];
  workExperiences: {
    role: string;
    company: string;
    period: string;
    description: string;
  }[];
}
