export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  type?: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  current?: boolean;
}

export interface Education {
  period: string;
  program: string;
  institution: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface PrivateSystem {
  id: string;
  domain: string;
  title: string;
  summary: string;
  stack: string[];
  scope: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
