export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'tools';
}

export interface Certificate {
  name: string;
  issuer: string;
  year: string;
}

export interface AnimatedElementProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export interface ParticleProps {
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
}